import { getArticle } from '@/app/db/storyblok';
import TypoWrapper from '@/components/molecules/typowrapper';

export const dynamic = 'force-dynamic';

/*
 * The story from the real space, cleaned before it renders. It needs the same
 * seeded story as /live.
 */
export default async function LiveCleanPage() {
	const text = await getArticle();

	return (
		<main>
			<TypoWrapper content={text} heading="lg" paragraph="lg" />
		</main>
	);
}
