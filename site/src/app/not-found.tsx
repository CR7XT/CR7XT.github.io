import { TLink } from '@/components/animations/TLink';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <main id="main" className="lost">
        <h1 className="punch" aria-label="This page is still asleep."><span className="pl">This page is</span><span className="pl">still asleep.</span></h1>
        <p>There is nothing at this address. The link may be old.</p>
        <TLink className="btn" href="/">Go to the start</TLink>
      </main>
      <Footer />
    </>
  );
}
