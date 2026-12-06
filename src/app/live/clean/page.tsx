import TypoWrapper from '@/components/molecules/typowrapper';
import { getArticle } from '@/lib/storyblok';

export const dynamic = 'force-dynamic';

// The story from a real space, cleaned before it renders.
export default async function LiveCleanPage() {
	const text = await getArticle();

	return (
		<main>
			<TypoWrapper content={text} heading="lg" paragraph="lg" />
		</main>
	);
}
