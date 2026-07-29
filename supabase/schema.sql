-- Run this SQL in your Supabase project's SQL Editor
-- https://supabase.com/dashboard/project/_/sql

-- Note: Supabase has uuid-ossp extension enabled by default, so we don't need to create it

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to images bucket
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
CREATE POLICY "Public Access" ON storage.objects FOR SELECT
USING (bucket_id = 'images');

DROP POLICY IF EXISTS "Authenticated Upload" ON storage.objects;
CREATE POLICY "Authenticated Upload" ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated Update" ON storage.objects;
CREATE POLICY "Authenticated Update" ON storage.objects FOR UPDATE
WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated Delete" ON storage.objects;
CREATE POLICY "Authenticated Delete" ON storage.objects FOR DELETE
USING (bucket_id = 'images' AND auth.role() = 'authenticated');

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('browser', 'phone')),
  tech TEXT[] NOT NULL,
  year TEXT NOT NULL,
  category TEXT NOT NULL,
  viz TEXT NOT NULL CHECK (viz IN ('cloud', 'cicd', 'monitoring')),
  image_url TEXT,
  link TEXT,
  github_link TEXT,
  featured BOOLEAN DEFAULT false,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  header TEXT,
  title_eyebrow TEXT,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  date TEXT NOT NULL,
  read_time TEXT NOT NULL,
  tags TEXT[] NOT NULL,
  featured_image TEXT,
  author TEXT DEFAULT 'John Carl Enero',
  author_avatar TEXT,
  title_font_size TEXT DEFAULT '48px',
  title_font_color TEXT DEFAULT '#000000',
  body_font_size TEXT DEFAULT '16px',
  body_font_color TEXT DEFAULT '#333333',
  published BOOLEAN DEFAULT true,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Certifications table
CREATE TABLE IF NOT EXISTS certifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  year TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Experience table
CREATE TABLE IF NOT EXISTS experience (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  period TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Public read access for projects (anyone can read)
DROP POLICY IF EXISTS "Projects are viewable by everyone" ON projects;
CREATE POLICY "Projects are viewable by everyone" 
  ON projects FOR SELECT 
  USING (true);

-- Admin write access for projects (only authenticated users can insert/update/delete)
DROP POLICY IF EXISTS "Only authenticated users can modify projects" ON projects;
CREATE POLICY "Only authenticated users can modify projects" 
  ON projects FOR ALL 
  USING (auth.role() = 'authenticated');

-- Public read access for blog posts (only published ones)
DROP POLICY IF EXISTS "Published blog posts are viewable by everyone" ON blog_posts;
CREATE POLICY "Published blog posts are viewable by everyone" 
  ON blog_posts FOR SELECT 
  USING (published = true);

-- Admin read access for all blog posts (including drafts)
DROP POLICY IF EXISTS "Admins can view all blog posts" ON blog_posts;
CREATE POLICY "Admins can view all blog posts" 
  ON blog_posts FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Admin write access for blog posts
DROP POLICY IF EXISTS "Only authenticated users can modify blog posts" ON blog_posts;
CREATE POLICY "Only authenticated users can modify blog posts" 
  ON blog_posts FOR ALL 
  USING (auth.role() = 'authenticated');

-- Public read access for certifications
DROP POLICY IF EXISTS "Certifications are viewable by everyone" ON certifications;
CREATE POLICY "Certifications are viewable by everyone" 
  ON certifications FOR SELECT 
  USING (true);

-- Admin write access for certifications
DROP POLICY IF EXISTS "Only authenticated users can modify certifications" ON certifications;
CREATE POLICY "Only authenticated users can modify certifications" 
  ON certifications FOR ALL 
  USING (auth.role() = 'authenticated');

-- Public read access for skills
DROP POLICY IF EXISTS "Skills are viewable by everyone" ON skills;
CREATE POLICY "Skills are viewable by everyone" 
  ON skills FOR SELECT 
  USING (true);

-- Admin write access for skills
DROP POLICY IF EXISTS "Only authenticated users can modify skills" ON skills;
CREATE POLICY "Only authenticated users can modify skills" 
  ON skills FOR ALL 
  USING (auth.role() = 'authenticated');

-- Public read access for experience
DROP POLICY IF EXISTS "Experience is viewable by everyone" ON experience;
CREATE POLICY "Experience is viewable by everyone" 
  ON experience FOR SELECT 
  USING (true);

-- Admin write access for experience
DROP POLICY IF EXISTS "Only authenticated users can modify experience" ON experience;
CREATE POLICY "Only authenticated users can modify experience" 
  ON experience FOR ALL 
  USING (auth.role() = 'authenticated');

-- Public read access for categories
DROP POLICY IF EXISTS "Categories are viewable by everyone" ON categories;
CREATE POLICY "Categories are viewable by everyone" 
  ON categories FOR SELECT 
  USING (true);

-- Admin write access for categories
DROP POLICY IF EXISTS "Only authenticated users can modify categories" ON categories;
CREATE POLICY "Only authenticated users can modify categories" 
  ON categories FOR ALL 
  USING (auth.role() = 'authenticated');

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_certifications_updated_at ON certifications;
CREATE TRIGGER update_certifications_updated_at BEFORE UPDATE ON certifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_skills_updated_at ON skills;
CREATE TRIGGER update_skills_updated_at BEFORE UPDATE ON skills
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_experience_updated_at ON experience;
CREATE TRIGGER update_experience_updated_at BEFORE UPDATE ON experience
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_categories_updated_at ON categories;
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Add new columns to existing blog_posts table (if they don't exist)
DO $$
BEGIN
  -- Add slug column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'slug'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN slug TEXT UNIQUE;
  END IF;

  -- Add header column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'header'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN header TEXT;
  END IF;

  -- Add title_eyebrow column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'title_eyebrow'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN title_eyebrow TEXT;
  END IF;

  -- Add featured_image column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'featured_image'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN featured_image TEXT;
  END IF;

  -- Add author column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'author'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN author TEXT DEFAULT 'John Carl Enero';
  END IF;

  -- Add author_avatar column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'author_avatar'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN author_avatar TEXT;
  END IF;

  -- Add title_font_size column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'title_font_size'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN title_font_size TEXT DEFAULT '48px';
  END IF;

  -- Add title_font_color column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'title_font_color'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN title_font_color TEXT DEFAULT '#000000';
  END IF;

  -- Add body_font_size column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'body_font_size'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN body_font_size TEXT DEFAULT '16px';
  END IF;

  -- Add body_font_color column if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'body_font_color'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN body_font_color TEXT DEFAULT '#333333';
  END IF;

  -- Generate slugs for existing posts that don't have them
  UPDATE blog_posts
  SET slug = lower(replace(replace(title, ' ', '-'), '/', '-'))
  WHERE slug IS NULL OR slug = '';

  -- Add github_link column to projects if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'github_link'
  ) THEN
    ALTER TABLE projects ADD COLUMN github_link TEXT;
  END IF;

  -- Add position column to projects if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'position'
  ) THEN
    ALTER TABLE projects ADD COLUMN position INTEGER DEFAULT 0;
  END IF;

  -- Add position column to blog_posts if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blog_posts' AND column_name = 'position'
  ) THEN
    ALTER TABLE blog_posts ADD COLUMN position INTEGER DEFAULT 0;
  END IF;
END $$;

-- Insert sample data (optional - can be removed)
-- Only insert if tables are empty to avoid duplicates
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM projects) THEN
    INSERT INTO projects (title, description, type, tech, year, category, viz, featured) VALUES
      ('AWS Multi-Region Infrastructure', 'Terraform-managed multi-region setup with auto-scaling, RDS clusters, and CloudFront distributions.', 'browser', ARRAY['Terraform', 'AWS', 'CloudFront'], '2024', 'Infrastructure', 'cloud', true),
      ('GitOps CI/CD Pipeline', 'Automated deployment pipeline using GitHub Actions, ArgoCD, and Kubernetes with canary releases.', 'browser', ARRAY['GitHub Actions', 'ArgoCD', 'Kubernetes'], '2024', 'DevOps', 'cicd', true),
      ('Kubernetes Monitoring Stack', 'Production-grade observability with Prometheus, Grafana, and custom alerting dashboards.', 'phone', ARRAY['Prometheus', 'Grafana', 'Helm'], '2023', 'Observability', 'monitoring', false);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM blog_posts) THEN
    INSERT INTO blog_posts (slug, header, title_eyebrow, title, excerpt, content, date, read_time, tags, author, title_font_size, title_font_color, body_font_size, body_font_color, published) VALUES
      ('zero-downtime-deployments-kubernetes', 'Engineering', 'Tutorial', 'Zero-Downtime Deployments with Kubernetes Rolling Updates', 'A deep dive into configuring rolling update strategies, readiness probes, and disruption budgets for production workloads.', '## Introduction

Deploying applications without downtime is crucial for production systems. Kubernetes provides several mechanisms to achieve this, with rolling updates being the most common strategy.

## Rolling Update Strategy

The default rolling update strategy in Kubernetes ensures that pods are replaced gradually, maintaining availability throughout the deployment process.

```yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0
```

### Key Parameters

- **maxSurge**: Maximum number of pods that can be created above the desired replicas
- **maxUnavailable**: Maximum number of pods that can be unavailable during the update

## Readiness Probes

Readiness probes are essential for ensuring that new pods are ready to receive traffic before they are added to the service.

```yaml
readinessProbe:
  httpGet:
    path: /health
    port: 8080
  initialDelaySeconds: 10
  periodSeconds: 5
```

## Disruption Budgets

Pod Disruption Budgets (PDBs) define how many pods can be unavailable during voluntary disruptions, providing guarantees for application availability.

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: my-app-pdb
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: my-app
```

## Best Practices

1. Always configure readiness probes
2. Use appropriate rolling update parameters
3. Implement Pod Disruption Budgets
4. Test deployments in staging first
5. Monitor deployment metrics

## Conclusion

Zero-downtime deployments require careful planning and configuration. By leveraging Kubernetes'' built-in features like rolling updates, readiness probes, and disruption budgets, you can ensure smooth deployments without impacting your users.', 'July 14, 2025', '8 min read', ARRAY['Kubernetes', 'DevOps'], 'John Carl Enero', '56px', '#000000', '18px', '#333333', true),
      ('terraform-state-management-scale', 'Engineering', 'Case Study', 'Terraform State Management at Scale', 'Lessons learned managing Terraform state across 40+ AWS accounts using remote backends, workspaces, and Atlantis.', '## The Challenge

Managing Terraform state across multiple AWS accounts presents unique challenges. Each account requires its own state file, and coordinating changes across them can become complex.

## Remote State Backend

Using S3 with DynamoDB for state locking is the industry standard for remote state management.

```hcl
terraform {
  backend "s3" {
    bucket         = "terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt true
  }
}
```

## Workspaces Strategy

Terraform workspaces allow you to manage multiple environments within a single configuration.

```bash
terraform workspace new dev
terraform workspace new staging
terraform workspace new prod
```

## Atlantis for Automation

Atlantis provides pull request automation for Terraform, enabling teams to review infrastructure changes before they are applied.

### Key Benefits

- Automated plan and apply in PRs
- Policy enforcement
- Cost estimation
- Drift detection

## Lessons Learned

After managing 40+ AWS accounts, here are our key takeaways:

1. **Separate state per environment**: Never share state between environments
2. **Use consistent naming**: Standardize S3 bucket and DynamoDB table names
3. **Implement state locking**: Always use DynamoDB for state locking
4. **Regular backups**: Enable versioning on S3 buckets
5. **Monitor state size**: Large state files can slow down operations

## Conclusion

Effective Terraform state management at scale requires a combination of proper tooling, automation, and best practices. With the right setup, you can confidently manage infrastructure across hundreds of accounts.', 'June 28, 2025', '12 min read', ARRAY['Terraform', 'AWS'], 'John Carl Enero', '48px', '#000000', '16px', '#333333', true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM certifications) THEN
    INSERT INTO certifications (name, issuer, year) VALUES
      ('AWS Certified Solutions Architect — Professional', 'Amazon Web Services', '2024'),
      ('Certified Kubernetes Administrator (CKA)', 'Cloud Native Computing Foundation', '2023'),
      ('HashiCorp Certified: Terraform Associate', 'HashiCorp', '2023');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM skills) THEN
    INSERT INTO skills (name) VALUES
      ('AWS'), ('Azure'), ('GCP'), ('Kubernetes'), ('Docker'), ('Terraform'),
      ('Helm'), ('ArgoCD'), ('GitHub Actions'), ('GitLab CI'), ('Ansible'),
      ('Prometheus'), ('Grafana'), ('Linux'), ('Python'), ('Go'), ('Bash'), ('PostgreSQL');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM experience) THEN
    INSERT INTO experience (role, company, period, description) VALUES
      ('Senior Cloud Engineer', 'Cloudbase Systems', '2023 — Present', 'Lead infrastructure architecture for a multi-tenant SaaS platform serving 300k+ users across four AWS regions.'),
      ('DevOps Engineer', 'Nexus Digital', '2021 — 2023', 'Built and maintained CI/CD infrastructure for 12 engineering teams. Reduced deployment cycle from 2 weeks to 2 hours.'),
      ('Backend Developer', 'Launchpad PH', '2019 — 2021', 'Node.js and Python services on AWS ECS. First exposure to infrastructure automation and containerization.');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM categories) THEN
    INSERT INTO categories (name) VALUES
      ('All'), ('Infrastructure'), ('DevOps'), ('Observability'), ('Security');
  END IF;
END $$;
