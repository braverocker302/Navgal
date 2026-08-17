import urllib.request
import sys
import time

urls = [
    'http://127.0.0.1:3000/',
    'http://127.0.0.1:3000/css/tokens.css',
    'http://127.0.0.1:3000/css/typography.css',
    'http://127.0.0.1:3000/css/base.css',
    'http://127.0.0.1:3000/css/navbar.css',
    'http://127.0.0.1:3000/css/hero.css',
    'http://127.0.0.1:3000/css/mission.css',
    'http://127.0.0.1:3000/css/technology.css',
    'http://127.0.0.1:3000/css/projects.css',
    'http://127.0.0.1:3000/css/orbital-environment.css',
    'http://127.0.0.1:3000/css/future-missions.css',
    'http://127.0.0.1:3000/css/updates.css',
    'http://127.0.0.1:3000/css/contact.css',
    'http://127.0.0.1:3000/css/footer.css',
    'http://127.0.0.1:3000/css/components.css',
    'http://127.0.0.1:3000/css/background.css',
    'http://127.0.0.1:3000/css/animations.css',
    'http://127.0.0.1:3000/js/app.js',
    'http://127.0.0.1:3000/js/config.js',
    'http://127.0.0.1:3000/js/config/contactConfig.js',
    'http://127.0.0.1:3000/js/data/updatesData.js',
    'http://127.0.0.1:3000/js/components/Navbar.js',
    'http://127.0.0.1:3000/js/components/Hero.js',
    'http://127.0.0.1:3000/js/components/MissionSection.js',
    'http://127.0.0.1:3000/js/components/TechnologySection.js',
    'http://127.0.0.1:3000/js/components/ProgramCard.js',
    'http://127.0.0.1:3000/js/components/ProjectsSection.js',
    'http://127.0.0.1:3000/js/components/OrbitalEnvironment.js',
    'http://127.0.0.1:3000/js/components/FutureMissions.js',
    'http://127.0.0.1:3000/js/components/UpdateCard.js',
    'http://127.0.0.1:3000/js/components/UpdatesSection.js',
    'http://127.0.0.1:3000/js/components/ContactForm.js',
    'http://127.0.0.1:3000/js/components/ContactSection.js',
    'http://127.0.0.1:3000/js/components/BackgroundLayer.js',
    'http://127.0.0.1:3000/js/components/Section.js',
    'http://127.0.0.1:3000/js/components/SectionHeading.js',
    'http://127.0.0.1:3000/js/components/Button.js',
    'http://127.0.0.1:3000/js/components/TextBlock.js',
    'http://127.0.0.1:3000/js/components/MediaContainer.js',
    'http://127.0.0.1:3000/js/components/Footer.js',
    'http://127.0.0.1:3000/js/components/LoadingScreen.js'
]

start_time = time.time()
success = True
for url in urls:
    try:
        req = urllib.request.urlopen(url, timeout=2)
        print(f"[{req.getcode()} OK] {url}")
    except Exception as e:
        print(f"[FAIL] {url} -> {e}")
        success = False

elapsed = time.time() - start_time
print(f"\nCompleted {len(urls)} requests in {elapsed:.3f}s")

if success:
    print(f">>> ALL {len(urls)} ENDPOINTS VERIFIED INSTANTLY (200 OK) <<<")
    sys.exit(0)
else:
    print(">>> SOME ENDPOINTS FAILED <<<")
    sys.exit(1)
