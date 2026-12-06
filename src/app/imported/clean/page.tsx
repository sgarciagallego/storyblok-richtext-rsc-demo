import TypoWrapper from '@/components/molecules/typowrapper';
import { imported } from '@/lib/imported';

export const dynamic = 'force-dynamic';

// The same imported HTML, cleaned before it renders.
export default function ImportedCleanPage() {
	return (
		<main>
			<TypoWrapper content={imported} heading="lg" paragraph="lg" />
		</main>
	);
}
