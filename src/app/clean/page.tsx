import TypoWrapper from '@/components/molecules/typowrapper';
import { article } from '@/lib/article';

export const dynamic = 'force-dynamic';

/*
 * Cleans the rich text, then renders it twice at different sizes. The tests
 * check the two sections get different classes.
 */
export default function CleanPage() {
	return (
		<main>
			<section data-testid="hero">
				<TypoWrapper content={article} heading="lg" paragraph="lg" />
			</section>
			<section data-testid="sidebar">
				<TypoWrapper content={article} heading="sm" paragraph="sm" />
			</section>
		</main>
	);
}
