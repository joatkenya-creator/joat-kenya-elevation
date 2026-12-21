-- ─── Reposition: AI, technology and marketing media lead ────────────────────
-- Virtual Assistants drops out of the public catalog (still offered as an
-- add-on on request). Mirrors src/data/services-catalog.ts — keep in sync.
update public.services set published = false where slug = 'virtual-assistants';
update public.services set display_order = 10 where slug = 'ai-solutions';
update public.services set display_order = 20 where slug = 'software-development';
update public.services set display_order = 30 where slug = 'digital-marketing';
update public.services set display_order = 40 where slug = 'media-content-production';
update public.services set display_order = 50 where slug = 'childrens-digital-education';
