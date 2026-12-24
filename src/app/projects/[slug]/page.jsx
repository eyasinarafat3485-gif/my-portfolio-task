import React from "react";
import { notFound } from "next/navigation";
import projects from "@/projects-data.json";
import ProjectDetailsClient from "./ProjectDetailsClient";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Eyasin Arafat",
    };
  }

  return {
    title: `${project.title} | Eyasin Arafat`,
    description: project.description,
  };
}

const ProjectDetailsPage = async ({ params }) => {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsClient project={project} />;
};

export default ProjectDetailsPage;
