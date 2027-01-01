import mikuDragon from './assets/miku_dragon.png';
import './App.css';
import React from "react";
import {FadeIn} from "./components/fadein.tsx";
import {Card} from "./components/card.tsx";
import sillybilly from './assets/sillybilly.png';
import discordDocs from './assets/discord_docs.png';

function App() {

  return (
    <>
      <section id="top-box" className="flex flex-wrap items-center justify-center">
        <div className="flex flex-col md:flex-row min-h-100 w-full lg:w-2/3 my-12 p-6 md:p-10 gap-6 md:gap-10 rounded-[14px] bg-blue-950 halo">
          <img src={mikuDragon} alt="miku dragon" className="size-50 md:size-80 object-cover self-center rounded-md halo shrink-0" />
          <div className="w-full p-4">
            <h1 className="section-title">About Me</h1>
            <ul className="mt-3 ml-6 text-xl list-['⋅☆⋅_'] text-sky-600 text-shadow-cyan-900 text-shadow-md marker:text-sky-700 marker:text-shadow-sm marker:text-shadow-sky-500 space-y-2">
              <li>Teen dev trying to turn a passion into a career</li>
              <li>Proficient in Rust & Typescript</li>
              <li>Experience programming in Java, C, C++, C#, & Python</li>
            </ul>
          </div>
        </div>
      </section>
      <section id="projects">
        <div className="my-20"></div>
        <FadeIn>
          <h1 className="section-title">My Projects</h1>
        </FadeIn>
        <div className="my-10"></div>
        <FadeIn className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(26rem,1fr))] gap-8 mx-10">
          <Card
            title="Sillybilly"
            description="The SillyBilly Discord bot, originally developed for the UES Discord Server to expand upon Goober Bot, is an action bot with many interesting, unique commands, many of them suggested by users."
            repo="https://github.com/TechmanJ27/sillybilly"
            image={sillybilly}
            docs="https://sillybilly.techmanj27.com/"
            link="https://discord.com/oauth2/authorize?client_id=1551408953865539666"
            linkTitle="Bot Invite Link"
          />
          <Card
            title="Discord Doc Gen"
            description="A zero-config CLI tool and GitHub Action to dynamically generate static HTML documentation for your Discord bot's registered slash commands directly from the Discord API. Works with bots built in discord.js, discord.py, Eris, or any other framework."
            repo="https://github.com/TechmanJ27/discord-doc-gen"
            image={discordDocs}
            link="https://www.npmjs.com/package/discord-doc-gen"
            linkTitle="npm package"
          />
        </FadeIn>
      </section>
      <div className="my-15"></div>
      <section id="contact">
        <div className="w-full h-25 bg-blue-950 border-t-2 border-t-cyan-400 flex flex-wrap items-center justify-center content-center gap-4">
          <p className="text-cyan-100">Discord: @techmanj27</p>
          <a href="https://www.fiverr.com/s/K3deXEV" target="_blank" rel="noopener noreferrer" className="text-cyan-100 underline">Fiver: TechmanJ27</a>
          <p className="text-cyan-100">Email: techmanj27.biz@gmail.com</p>
        </div>
      </section>
    </>
  );
}

export default App;
