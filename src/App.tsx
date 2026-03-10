import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold">
            <span className="text-primary">Learning</span> Center
          </h1>
          <nav className="flex items-center gap-4">
            <Button variant="ghost">Dashboard</Button>
            <Button variant="ghost">Courses</Button>
            <Button variant="ghost">My Learning</Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col items-start gap-6">
          <Badge className="bg-secondary text-secondary-foreground">
            ✨ New courses available
          </Badge>
          <h2 className="text-5xl font-bold tracking-tight">
            Elevate Your <span className="text-primary">Skills</span>
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Explore curated learning paths, track your progress, and achieve
            your professional development goals.
          </p>
          <div className="flex gap-3">
            <Button size="lg">Browse Courses</Button>
            <Button size="lg" variant="outline">
              View Learning Paths
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Courses Available
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">48</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Learning Paths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">12</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Hours of Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">320+</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default App;
