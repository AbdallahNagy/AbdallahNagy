import { Component } from '@angular/core';

export interface ProjectTool {
  name: string;
  description: string;
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tools: ProjectTool[];
  stack: string[];
  website: string;
  download: string;
  github: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly project: Project = {
    title: 'Dyno',
    tagline: 'A Dataverse developer toolkit and MCP server for Dynamics 365 and Power Platform.',
    description:
      'An open-source Windows desktop toolkit that brings everyday Dataverse developer and admin work into one app, with 15 built-in tools. It also ships an MCP server with about 28 tools that lets AI agents read and change Dataverse: tables, forms, views, plugins, solutions, security roles and records.',
    highlights: [
      'Modern UI with great usability — easy to figure out without reading docs.',
      'Lightweight and fast, not bloated, and stable enough to rely on every day.',
      'Your data stays local — the app talks to Dataverse directly from your machine through a local API bound to 127.0.0.1.',
      'Connects to Online environments with Microsoft sign-in, and to on-premises with Active Directory or IFD.',
      'AI agents work through the MCP server, and every change is shown as a plan that needs your approval before it runs.',
    ],
    tools: [
      { name: 'Data Migration', description: 'Move data between environments with a guided workflow.' },
      { name: 'Plugin Registration', description: 'Manage assemblies, types, steps and images.' },
      { name: 'FetchXML Builder', description: 'Build, run and refine FetchXML queries.' },
      { name: 'Attribute Explorer', description: 'Inspect every table, field, type and lookup.' },
      { name: 'MCP Server', description: 'Let AI agents read and change Dataverse, with your approval.' },
    ],
    stack: ['Electron', 'React', 'TypeScript', 'ASP.NET Core', '.NET 9', 'Dataverse'],
    website: 'https://dyno.abdallahnagy.com/',
    download: 'https://github.com/AbdallahNagy/Dyno/releases/latest/download/Dyno-Setup.exe',
    github: 'https://github.com/AbdallahNagy/Dyno',
  };
}
