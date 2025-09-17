-- Update the projects table to support GitHub integration
DROP TABLE IF EXISTS public.projects;

CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  github_id BIGINT UNIQUE,
  name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  description TEXT,
  html_url TEXT NOT NULL,
  clone_url TEXT,
  homepage TEXT,
  language TEXT,
  topics TEXT[],
  stargazers_count INTEGER DEFAULT 0,
  forks_count INTEGER DEFAULT 0,
  size INTEGER DEFAULT 0,
  default_branch TEXT DEFAULT 'main',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  pushed_at TIMESTAMP WITH TIME ZONE,
  is_featured BOOLEAN DEFAULT false,
  custom_image_url TEXT,
  category TEXT DEFAULT 'fullstack',
  technologies TEXT[]
);

-- Enable Row Level Security
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access (since this is a portfolio)
CREATE POLICY "Projects are publicly readable" 
ON public.projects 
FOR SELECT 
USING (true);

-- Create policy to allow authenticated users to manage projects
CREATE POLICY "Authenticated users can manage projects" 
ON public.projects 
FOR ALL 
USING (auth.uid() IS NOT NULL);

-- Create index for performance
CREATE INDEX idx_projects_github_id ON public.projects(github_id);
CREATE INDEX idx_projects_featured ON public.projects(is_featured);
CREATE INDEX idx_projects_language ON public.projects(language);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();