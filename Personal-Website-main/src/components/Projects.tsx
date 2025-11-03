import Image from 'next/image';

export default function Projects() {
	const projects = [
		{
			image: '/literaid.png',
			alt: 'literaid project',
			title: 'Literaid – bookstore App',
			description:
				'Literaid adalah aplikasi penjualan buku yang memudahkan pengguna menemukan, membeli, dan mengoleksi buku favorit dengan lebih praktis. ',
			tags: ['Bookstore', 'E-Commerce',],
		},
		{
			image: '/figma.png',
			alt: 'figma app',
			title: 'PennyWise – Smart Money Tracker',
			description:
				'Pennywise adalah aplikasi pengelola keuangan yang membantu pengguna mencatat pemasukan dan pengeluaran, mengatur anggaran, serta memonitor kondisi keuangan dengan lebih mudah dan terarah.',
			tags: ['UI/UX', 'Design'],
		},
	];

	return (
		<section id="projects" className="space-y-6">
			<h3 className="text-sm uppercase tracking-wide font-medium text-zinc-500 dark:text-zinc-300">
				projects
			</h3>

			{/* Loop semua project */}
			{projects.map((project, index) => (
				<div
					key={index}
					className="flex flex-col md:flex-row gap-x-6 gap-y-2"
				>
					<Image
						alt={project.alt}
						src={project.image}
						className="w-full md:w-3xs aspect-video rounded-3xl object-cover"
						width={800}
						height={500}
					/>

					<div className="w-full">
						<h4 className="font-medium text-zinc-800 dark:text-zinc-100 mb-2">
							{project.title}
						</h4>
						<p className="text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed">
							{project.description}
						</p>

						<div className="flex items-center flex-wrap gap-x-2.5 mt-2">
							{project.tags.map((tag, tagIndex) => (
								<span
									key={tagIndex}
									className="px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm text-zinc-500 dark:text-zinc-300 text-xs"
								>
									{tag}
								</span>
							))}
						</div>
					</div>
				</div>
			))}
		</section>
	);
}