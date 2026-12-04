CREATE TABLE public.participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    symbol_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.wishlists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_name TEXT NOT NULL REFERENCES public.participants(name) ON DELETE CASCADE,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous read participants name only" ON public.participants
    FOR SELECT USING (true);

CREATE POLICY "Allow public select wishlists" ON public.wishlists
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update wishlists" ON public.wishlists
    FOR ALL USING (true);

INSERT INTO public.participants (name, symbol_id) VALUES
('Ірина', 'gold_star'),
('Тетяна', 'red_flower'),
('Людмила', 'christmas_tree'),
('Володимир', 'reindeer'),
('Лілія', 'snowflake'),
('Діана', 'moon_stars'),
('Даша', 'gift_box'),
('Валерія', 'jingle_bell'),
('Максим', 'gingerbread'),
('Наталка', 'bauble'),
('Світлана', 'fireworks'),
('Валентина', 'golden_flower')
ON CONFLICT (name) DO UPDATE SET symbol_id = EXCLUDED.symbol_id;
