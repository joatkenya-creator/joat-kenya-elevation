-- The JOAT site moved from joatkenya.com to joat-global.com (joatkenya.com now
-- 301s there). Edge functions only accept browser calls whose Origin matches
-- site_url, and referral links are validated against it, so it must follow.
-- Apply when the new build is live on joat-global.com, not before.
update public.affiliate_programs
  set site_url = 'https://joat-global.com'
  where id = 'joat';
