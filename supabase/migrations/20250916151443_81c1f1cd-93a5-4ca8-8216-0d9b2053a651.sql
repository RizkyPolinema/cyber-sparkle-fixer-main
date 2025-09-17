-- Update all certificate issuers to Cisco Academy
UPDATE public.certificates 
SET issuer = 'Cisco Academy'
WHERE issuer IS NOT NULL;