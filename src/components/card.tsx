import React from "react";

interface CardProps {
	title: string;
	description: string;
	repo: string;
	image: string;
	docs?: string;
	link?: string;
	linkTitle?: string;
}

export function Card({
	title,
	description,
	repo,
	image,
	docs,
	link,
	linkTitle,
}: CardProps) {
	const buttonClasses =
		"whitespace-nowrap shrink-0 inline-block rounded-xs border-2 border-cyan-500 border-b-cyan-300 bg-cyan-950 px-2 py-1 text-sm md:text-md lg:text-lg text-cyan-50 transition-colors hover:border-cyan-400 hover:bg-cyan-900";

	return (
		<div className="relative flex flex-col justify-between min-h-85 w-full p-4 rounded-2xl bg-blue-950 halo">
			<div className="flex items-start justify-between gap-4 w-full">
				<div className="flex-1 min-w-0">
					<h3 className="text-cyan-200 text-shadow-cyan-100 text-shadow-md text-4xl mb-5">
						{title}
					</h3>
					<p className="text-sm text-white text-shadow-black text-shadow-sm">
						{description}
					</p>
				</div>
				<img
					className="w-[30%] min-w-24 max-w-56 aspect-square object-cover shrink-0 rounded-xl outline-3 outline-gray-900"
					src={image}
					alt={`${title} image`}
				/>
			</div>

			<div className="mt-5 flex gap-2 md:flex-nowrap max-md:flex-wrap">
				<a
					className={buttonClasses}
					href={repo}
					target="_blank"
					rel="noopener noreferrer"
				>
					GitHub Repo
				</a>

				{docs && (
					<a
						className={buttonClasses}
						href={docs}
						target="_blank"
						rel="noopener noreferrer"
					>
						Documentation
					</a>
				)}

				{link && (
					<a
						className={buttonClasses}
						href={link}
						target="_blank"
						rel="noopener noreferrer"
					>
						{linkTitle}
					</a>
				)}
			</div>
		</div>
	);
}