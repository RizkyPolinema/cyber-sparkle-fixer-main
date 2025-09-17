import { useState, useEffect } from "react";
import { ExternalLink, Github, Code, Palette, Database, Smartphone, RefreshCw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";


const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { toast } = useToast();

  const filters = [
    { id: "all", label: "All Projects", icon: Code },
    { id: "frontend", label: "Frontend", icon: Palette },
    { id: "backend", label: "Backend", icon: Database },
    { id: "fullstack", label: "Full Stack", icon: Code },
    { id: "mobile", label: "Mobile", icon: Smartphone },
    { id: "blockchain", label: "Blockchain", icon: Code },
  ];

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('is_featured', { ascending: false })
        .order('stargazers_count', { ascending: false });

      if (error) {
        console.error('Error fetching projects:', error);
        toast({
          title: "Error",
          description: "Failed to fetch projects from database",
          variant: "destructive",
        });
        return;
      }

      setProjects(data || []);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchGitHubRepos = async (forceRefresh = false) => {
    setRefreshing(true);
    try {
      const { data, error } = await supabase.functions.invoke('fetch-github-repos', {
        body: {
          username: 'RizkyPolinema', // Replace with your GitHub username
          forceRefresh
        }
      });

      if (error) {
        console.error('Error fetching GitHub repos:', error);
        toast({
          title: "Error",
          description: "Failed to fetch GitHub repositories",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success",
        description: `${data.message}`,
      });

      // Refresh the projects list
      await fetchProjects();

      // Generate images for projects without them
      if (data.count > 0) {
        generateProjectImages();
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setRefreshing(false);
    }
  };

  const generateProjectImages = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('update-project-images');

      if (error) {
        console.error('Error generating images:', error);
        return;
      }

      if (data.successful > 0) {
        toast({
          title: "Images Generated",
          description: `Generated ${data.successful} project images`,
        });
        // Refresh projects to show new images
        await fetchProjects();
      }
    } catch (error) {
      console.error('Error generating images:', error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="cyber-text">GitHub Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my latest work from GitHub repositories with AI-generated project images.
            Each project showcases different aspects of modern development.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Button
              onClick={() => fetchGitHubRepos(false)}
              disabled={refreshing}
              className="cyber-border"
            >
              {refreshing ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Sync GitHub Repos
            </Button>
            <Button
              onClick={() => fetchGitHubRepos(true)}
              disabled={refreshing}
              variant="outline"
              className="cyber-border"
            >
              Force Refresh
            </Button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={activeFilter === id ? "default" : "outline"}
              onClick={() => setActiveFilter(id)}
              className={`
                cyber-border group transition-all duration-300
                ${activeFilter === id
                  ? "bg-primary text-primary-foreground cyber-glow"
                  : "hover:border-primary"
                }
              `}
            >
              <Icon className="h-4 w-4 mr-2 group-hover:animate-float" />
              {label}
            </Button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-lg">Loading projects...</span>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className={`
                  cyber-border hover:cyber-glow transition-all duration-500 group
                  ${project.is_featured ? "lg:col-span-2" : ""}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="space-y-4">


                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                        {project.name}
                      </CardTitle>
                      <CardDescription className="mt-2">
                        {project.description || "No description available"}
                      </CardDescription>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        {project.language && (
                          <span className="flex items-center gap-1">
                            <Code className="h-3 w-3" />
                            {project.language}
                          </span>
                        )}
                        {project.stargazers_count > 0 && (
                          <span className="flex items-center gap-1">
                            ⭐ {project.stargazers_count}
                          </span>
                        )}
                        {project.forks_count > 0 && (
                          <span className="flex items-center gap-1">
                            🍴 {project.forks_count}
                          </span>
                        )}
                      </div>
                    </div>

                    {project.is_featured && (
                      <Badge className="bg-accent text-accent-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies && project.technologies.length > 0 ? (
                      project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs cyber-border"
                        >
                          {tech}
                        </Badge>
                      ))
                    ) : project.topics && project.topics.length > 0 ? (
                      project.topics.slice(0, 5).map((topic) => (
                        <Badge
                          key={topic}
                          variant="outline"
                          className="text-xs cyber-border"
                        >
                          #{topic}
                        </Badge>
                      ))
                    ) : null}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="cyber-border flex-1 group"
                      asChild
                    >
                      <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2 group-hover:animate-float" />
                        View Code
                      </a>
                    </Button>

                    {project.homepage && (
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1 group"
                        asChild
                      >
                        <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2 group-hover:animate-float" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No projects message */}
        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {projects.length === 0
                ? "No projects found. Click 'Sync GitHub Repos' to load your repositories."
                : "No projects found for the selected filter."
              }
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;