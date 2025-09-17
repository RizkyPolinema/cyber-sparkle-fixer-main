import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    const googleApiKey = Deno.env.get('GOOGLE_API_KEY');
    if (!googleApiKey) {
      throw new Error('Google API key not configured');
    }

    // Extract folder ID from Google Drive URL
    const folderUrl = 'https://drive.google.com/drive/folders/1_5yNlLtQKw5yzPId1otNPJvc77O1QBXU';
    const folderId = '1_5yNlLtQKw5yzPId1otNPJvc77O1QBXU';

    console.log('Fetching files from Google Drive folder:', folderId);

    // Fetch files from Google Drive
    const driveResponse = await fetch(
      `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents&key=${googleApiKey}&fields=files(id,name,mimeType,createdTime,webViewLink,webContentLink)`
    );

    if (!driveResponse.ok) {
      const errorText = await driveResponse.text();
      console.error('Google Drive API error:', errorText);
      throw new Error(`Google Drive API error: ${driveResponse.status} - ${errorText}`);
    }

    const driveData = await driveResponse.json();
    console.log('Found files:', driveData.files?.length || 0);

    if (!driveData.files || driveData.files.length === 0) {
      return new Response(JSON.stringify({ 
        message: 'No files found in the folder',
        certificates: []
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Process certificates from Google Drive files
    const certificates = [];
    
    for (const file of driveData.files) {
      console.log('Processing file:', file.name);
      
      // Extract certificate info from filename or use defaults
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop()?.toLowerCase();
      
      // Skip non-certificate files
      if (!fileExtension || !['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'].includes(fileExtension)) {
        continue;
      }

      // Parse certificate info from filename (you can customize this logic)
      const nameParts = fileName.replace(/\.[^/.]+$/, "").split('-').map(part => part.trim());
      
      let title = nameParts[0] || fileName;
      let issuer = nameParts[1] || 'Unknown Issuer';
      let category = 'Professional';
      let skills = [];

      // Categorize based on filename content
      const lowerTitle = title.toLowerCase();
      if (lowerTitle.includes('web') || lowerTitle.includes('frontend') || lowerTitle.includes('react')) {
        category = 'Web Development';
        skills = ['React', 'JavaScript', 'HTML', 'CSS'];
      } else if (lowerTitle.includes('cloud') || lowerTitle.includes('aws') || lowerTitle.includes('azure')) {
        category = 'Cloud Computing';
        skills = ['Cloud Computing', 'Infrastructure'];
      } else if (lowerTitle.includes('security') || lowerTitle.includes('cyber')) {
        category = 'Security';
        skills = ['Cybersecurity', 'Security Frameworks'];
      } else if (lowerTitle.includes('mobile') || lowerTitle.includes('android') || lowerTitle.includes('ios')) {
        category = 'Mobile';
        skills = ['Mobile Development'];
      }

      const certificate = {
        title: title,
        issuer: issuer,
        description: `Professional certification in ${title}`,
        date: new Date(file.createdTime).toISOString(),
        category: category,
        image_url: file.mimeType.startsWith('image/') ? `https://drive.google.com/uc?id=${file.id}` : null,
        credential_url: file.webViewLink,
        download_url: file.webContentLink,
        skills: skills,
        google_drive_id: file.id,
        file_name: fileName
      };

      certificates.push(certificate);
    }

    console.log('Processed certificates:', certificates.length);

    // Upsert certificates to Supabase
    if (certificates.length > 0) {
      // First, get existing certificates to avoid duplicates
      const { data: existingCerts } = await supabaseClient
        .from('certificates')
        .select('google_drive_id')
        .in('google_drive_id', certificates.map(c => c.google_drive_id));

      const existingIds = new Set(existingCerts?.map(c => c.google_drive_id) || []);
      
      // Filter out existing certificates
      const newCertificates = certificates.filter(c => !existingIds.has(c.google_drive_id));
      
      if (newCertificates.length > 0) {
        const { error: insertError } = await supabaseClient
          .from('certificates')
          .insert(newCertificates);

        if (insertError) {
          console.error('Error inserting certificates:', insertError);
          throw insertError;
        }

        console.log('Inserted new certificates:', newCertificates.length);
      }
    }

    // Fetch all certificates from database
    const { data: allCertificates, error: fetchError } = await supabaseClient
      .from('certificates')
      .select('*')
      .order('date', { ascending: false });

    if (fetchError) {
      console.error('Error fetching certificates:', fetchError);
      throw fetchError;
    }

    return new Response(JSON.stringify({ 
      message: `Successfully synced ${certificates.length} certificates`,
      certificates: allCertificates || []
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in sync-certificates function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      certificates: []
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});