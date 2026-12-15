/**
 * All imagery is served from Unsplash's image CDN with fixed IDs, so the
 * compositions are stable. `auto=format` lets the CDN negotiate WebP/AVIF
 * where supported while `w` keeps payloads appropriate to their usage.
 */
const unsplash = (id, width = 1800, quality = 82) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`

export const images = {
  hero: unsplash('photo-1600210492486-724fe5c67fb0', 2400),
  intro: unsplash('photo-1600607687939-ce8a6c25118c', 2200),
  quote: unsplash('photo-1617806118233-18e1de247200', 2400),

  story: [
    unsplash('photo-1600566753086-00f18fb6b3ea'),
    unsplash('photo-1618221195710-dd6b41faaea6'),
    unsplash('photo-1600585154340-be6161a56a0c'),
  ],

  projects: [
    unsplash('photo-1600607688969-a5bfcd646154'),
    unsplash('photo-1616486338812-3dadae4b4ace'),
    unsplash('photo-1600566753051-f0b89df2dd90'),
    unsplash('photo-1615529182904-14819c35db37'),
    unsplash('photo-1600210491892-03d54c0aaf87'),
    unsplash('photo-1615874959474-d609969a20ed'),
  ],

  details: [
    unsplash('photo-1618220179428-22790b461013', 1200),
    unsplash('photo-1556911220-bff31c812dba', 1200),
    unsplash('photo-1505693416388-ac5ce068fe85', 1200),
    unsplash('photo-1600489000022-c2086d79f9d4', 1200),
    unsplash('photo-1600566753190-17f0baa2a6c3', 1200),
    unsplash('photo-1556912167-f556f1f39fdf', 1200),
    unsplash('photo-1600607687644-c7171b42498f', 1200),
    unsplash('photo-1616594039964-ae9021a400a0', 1200),
  ],
}

export default images
