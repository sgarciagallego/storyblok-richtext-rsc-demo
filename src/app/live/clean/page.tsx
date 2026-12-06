import { getArticle } from '@/app/db/storyblok';
import TypoWrapper from '@/components/molecules/typowrapper';

export const dynamic = 'force-dynamic';

export default async function LiveCleanPage() {
	const text = await getArticle();

	return (
		<main>
			<TypoWrapper content={text} heading="lg" paragraph="lg" />
		</main>
	);
}
