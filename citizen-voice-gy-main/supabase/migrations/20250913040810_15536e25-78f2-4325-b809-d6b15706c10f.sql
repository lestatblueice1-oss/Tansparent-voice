-- Create resources table for storing external API data
CREATE TABLE public.resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT,
  resource_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(title, category, location)
);

-- Enable Row Level Security
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (resources are public data)
CREATE POLICY "Resources are publicly readable" 
ON public.resources 
FOR SELECT 
USING (true);

-- Create policy for service role to insert/update resources
CREATE POLICY "Service role can manage resources" 
ON public.resources 
FOR ALL 
USING (auth.jwt() ->> 'role' = 'service_role');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_resources_updated_at
BEFORE UPDATE ON public.resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_resources_category ON public.resources(category);
CREATE INDEX idx_resources_location ON public.resources(location);
CREATE INDEX idx_resources_created_at ON public.resources(created_at);