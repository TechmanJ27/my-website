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
		"inline-block rounded-xs border-2 border-cyan-500 border-b-cyan-300 bg-cyan-950 px-2 py-1 text-sm text-cyan-50 transition-colors hover:border-cyan-400 hover:bg-cyan-900";

	return (
		<div className="relative h-95 md:h-85 w-full w-max-100 p-4 rounded-2xl bg-blue-950 halo">
			<div className="h-60 w-full">
				<img
					className="w-31 h-31 float-right ml-3 mb-5 rounded-xl outline-3 outline-gray-900"
					src={image}
					alt={`${title} image`}
				/>
				<h3 className="text-cyan-200 text-shadow-cyan-100 text-shadow-md text-4xl mb-5">
					{title}
				</h3>
				<p className="text-sm text-white text-shadow-black text-shadow-sm">
					{description}
				</p>
			</div>

			<div className="mt-15 lg:mt-5 flex flex-wrap gap-2">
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