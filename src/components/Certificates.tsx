import { Award, Calendar, ExternalLink, RefreshCw, X, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  description: string;
  date: string;
  category: string;
  image_url?: string;
  credential_url?: string;
  download_url?: string;
  skills: string[];
  google_drive_id?: string;
  file_name?: string;
}

const Certificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const { toast } = useToast();

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setCertificates(data || []);
    } catch (error) {
      console.error('Error fetching certificates:', error);
      toast({
        title: "Error",
        description: "Failed to fetch certificates",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const syncCertificates = async () => {
    setSyncing(true);
    try {
      const { data, error } = await supabase.functions.invoke('sync-certificates');
      
      if (error) throw error;
      
      toast({
        title: "Success",
        description: data.message || "Certificates synced successfully",
      });
      
      // Refresh certificates list
      await fetchCertificates();
    } catch (error) {
      console.error('Error syncing certificates:', error);
      toast({
        title: "Error",
        description: "Failed to sync certificates from Google Drive",
        variant: "destructive",
      });
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchCertificates();

    // Set up real-time subscription
    const channel = supabase
      .channel('certificates-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'certificates'
        },
        () => {
          fetchCertificates();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Web Development': 'bg-primary/10 text-primary border-primary/20',
      'Cloud Computing': 'bg-secondary/10 text-secondary border-secondary/20',
      'Frontend': 'bg-accent/10 text-accent border-accent/20',
      'Security': 'bg-destructive/10 text-destructive border-destructive/20',
      'Backend': 'bg-muted text-muted-foreground border-muted-foreground/20',
      'Mobile': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
    };
    return colors[category as keyof typeof colors] || 'bg-muted text-muted-foreground border-muted-foreground/20';
  };

  const getEnhancedDescription = (cert: Certificate) => {
    if (cert.description && cert.description.length > 50) {
      return cert.description;
    }
    
    // Generate enhanced description based on issuer, title and category
    const baseDescription = cert.description || '';
    
    // Special handling for Cisco Academy certificates
    if (cert.issuer?.toLowerCase().includes('cisco')) {
      const ciscoDescriptions = {
        'Introduction to Cybersecurity': 'Sertifikat pengantar keamanan siber dari Cisco Networking Academy yang mencakup konsep dasar keamanan informasi, ancaman siber, teknik perlindungan data, dan prinsip-prinsip keamanan jaringan. Program ini memberikan pemahaman fundamental tentang landscape keamanan siber modern.',
        'Cybersecurity Essentials': 'Sertifikat keamanan siber esensial dari Cisco Academy yang mengajarkan teknik pertahanan siber, analisis ancaman, implementasi kontrol keamanan, dan manajemen risiko. Materi mencakup keamanan endpoint, network security, dan incident response.',
        'Introduction to IoT': 'Sertifikat pengantar Internet of Things dari Cisco Academy yang membahas arsitektur IoT, protokol komunikasi, sensor dan aktuator, serta keamanan perangkat IoT. Program ini memberikan dasar untuk memahami ekosistem IoT modern.',
        'CCNA': 'Sertifikat Cisco Certified Network Associate yang mencakup fundamental networking, routing dan switching, konfigurasi perangkat Cisco, troubleshooting jaringan, dan implementasi protokol jaringan. Sertifikasi ini merupakan foundation untuk karir di bidang networking.',
        'JavaScript Essentials': 'Sertifikat JavaScript Essentials dari Cisco Academy yang mengajarkan pemrograman JavaScript dari dasar hingga lanjutan, manipulasi DOM, event handling, AJAX, dan pengembangan aplikasi web interaktif.',
        'Python Essentials': 'Sertifikat Python Essentials dari Cisco Academy yang mencakup fundamental pemrograman Python, struktur data, algoritma, object-oriented programming, dan pengembangan aplikasi dengan Python.',
        'Security': 'Sertifikat keamanan dari Cisco Academy yang mengajarkan prinsip-prinsip security, threat analysis, vulnerability assessment, dan implementasi solusi keamanan enterprise.'
      };
      
      // Find matching description based on title keywords
      for (const [keyword, description] of Object.entries(ciscoDescriptions)) {
        if (cert.title.toLowerCase().includes(keyword.toLowerCase())) {
          return baseDescription + (baseDescription ? ' ' : '') + description;
        }
      }
      
      // Default Cisco description if no specific match
      return baseDescription + (baseDescription ? ' ' : '') + 
        'Sertifikat profesional dari Cisco Networking Academy yang memberikan pemahaman mendalam tentang teknologi jaringan dan keamanan siber. Program ini dirancang dengan kurikulum industri terkini dan hands-on learning untuk mempersiapkan profesional IT yang kompeten.';
    }
    
    // Enhanced descriptions for other categories
    const categoryDescriptions = {
      'Security': 'Sertifikat keamanan siber yang mencakup prinsip-prinsip keamanan informasi, analisis ancaman, vulnerability assessment, dan implementasi kontrol keamanan. Materi pembelajaran meliputi network security, ethical hacking, dan incident response.',
      'Web Development': 'Sertifikat pengembangan web yang mencakup teknologi frontend dan backend modern, framework JavaScript, responsive design, dan best practices dalam pembangunan aplikasi web yang scalable dan secure.',
      'Cloud Computing': 'Sertifikat komputasi awan yang mencakup arsitektur cloud, layanan AWS/Azure/GCP, containerization, microservices, dan implementasi solusi cloud-native dengan fokus pada scalability dan reliability.',
      'Frontend': 'Sertifikat pengembangan frontend yang mencakup HTML5, CSS3, JavaScript ES6+, framework React/Vue/Angular, responsive design, dan optimization untuk user experience yang optimal.',
      'Backend': 'Sertifikat pengembangan backend yang mencakup arsitektur server, database design, API development, microservices, dan implementasi sistem backend yang robust dan scalable.',
      'Mobile': 'Sertifikat pengembangan mobile yang mencakup platform iOS/Android, cross-platform development, mobile UI/UX, dan deployment aplikasi mobile ke app store.'
    };
    
    const enhancedDesc = categoryDescriptions[cert.category as keyof typeof categoryDescriptions] || 
      `Sertifikat profesional dalam bidang ${cert.category.toLowerCase()} yang menunjukkan penguasaan konsep dan praktik industri terkini dengan hands-on experience.`;
    
    return baseDescription + (baseDescription ? ' ' : '') + enhancedDesc;
  };

  return (
    <section id="certificates" className="py-20 px-4 lg:px-8 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-primary font-medium">Sertifikat & Kredensial</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Sertifikat 
            <span className="cyber-text"> Profesional</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Koleksi sertifikat dan kredensial yang menunjukkan komitmen saya dalam pembelajaran berkelanjutan dan pengembangan keahlian teknologi.
          </p>
          
          <Button 
            onClick={syncCertificates}
            disabled={syncing}
            className="cyber-glow"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Sinkronisasi...' : 'Sinkronisasi dari Google Drive'}
          </Button>
        </div>

        {/* Certificates Grid */}
        {loading ? (
          <div className="text-center py-12">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Memuat sertifikat...</p>
          </div>
        ) : certificates.length === 0 ? (
          <div className="text-center py-12">
            <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Belum Ada Sertifikat</h3>
            <p className="text-muted-foreground mb-6">Klik tombol sinkronisasi untuk mengambil sertifikat dari Google Drive</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates.map((cert) => (
              <Card key={cert.id} className="cyber-border group hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-2">
                  <Badge className={getCategoryColor(cert.category)}>
                    {cert.category}
                  </Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(cert.date)}
                  </div>
                </div>
                
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {cert.title}
                </CardTitle>
                
                <CardDescription className="text-base">
                  <span className="font-medium text-foreground">{cert.issuer}</span>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed line-clamp-3">
                  {getEnhancedDescription(cert)}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <Button 
                    size="sm" 
                    className="cyber-glow"
                    onClick={() => setSelectedCertificate(cert)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Lihat Sertifikat
                  </Button>
                  
                  {cert.credential_url && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => window.open(cert.credential_url, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Kredensial
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg bg-card border cyber-border">
            <div className="text-3xl font-bold text-primary mb-2">
              {certificates.length}+
            </div>
            <div className="text-muted-foreground">Sertifikat Diperoleh</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card border cyber-border">
            <div className="text-3xl font-bold text-secondary mb-2">
              {Array.from(new Set(certificates.map(c => c.category))).length}
            </div>
            <div className="text-muted-foreground">Kategori Keahlian</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card border cyber-border">
            <div className="text-3xl font-bold text-accent mb-2">
              {Array.from(new Set(certificates.flatMap(c => c.skills))).length}+
            </div>
            <div className="text-muted-foreground">Teknologi Dikuasai</div>
          </div>
        </div>
      </div>

      {/* Certificate Detail Modal */}
      <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary mb-2">
              {selectedCertificate?.title}
            </DialogTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Badge className={selectedCertificate ? getCategoryColor(selectedCertificate.category) : ''}>
                {selectedCertificate?.category}
              </Badge>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {selectedCertificate && formatDate(selectedCertificate.date)}
              </div>
            </div>
          </DialogHeader>
          
          <div className="space-y-6 mt-6">
            {/* Issuer */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Penerbit</h3>
              <p className="text-foreground">{selectedCertificate?.issuer}</p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold text-lg mb-2">Deskripsi</h3>
              <p className="text-muted-foreground leading-relaxed">
                {selectedCertificate && getEnhancedDescription(selectedCertificate)}
              </p>
            </div>

            {/* Skills */}
            {selectedCertificate?.skills && selectedCertificate.skills.length > 0 && (
              <div>
                <h3 className="font-semibold text-lg mb-3">Keahlian yang Dipelajari</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCertificate.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Certificate Image/Preview */}
            {selectedCertificate?.image_url && (
              <div>
                <h3 className="font-semibold text-lg mb-3">Preview Sertifikat</h3>
                <div className="rounded-lg overflow-hidden border cyber-border bg-card/50">
                  <img 
                    src={selectedCertificate.image_url} 
                    alt={`Sertifikat ${selectedCertificate.title}`}
                    className="w-full h-auto object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t">
              {selectedCertificate?.credential_url && (
                <Button 
                  className="cyber-glow flex-1"
                  onClick={() => window.open(selectedCertificate.credential_url, '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Buka Kredensial Resmi
                </Button>
              )}
              
              <Button 
                variant="outline" 
                onClick={() => setSelectedCertificate(null)}
                className="flex-1"
              >
                <X className="h-4 w-4 mr-2" />
                Tutup
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Certificates;