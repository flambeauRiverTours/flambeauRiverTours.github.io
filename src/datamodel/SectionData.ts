/**
 * Data model for various portions of the site
 */

import type { JSX } from "react";

export interface ISectionData{
    id: string; //anchor id, used for #links and navigation
    buttonTitle: string;
    group: SectionGroup;
    bodyTextSections: IBodyTextSection[];
}

export interface IBodyTextSection{
    id?: string; //anchor id for linking straight to this entry, e.g. #experience-spie
    title: string;
    subtitle?: string; //secondary line under the title, e.g. company, location, and dates
    body: string | JSX.Element;
    style: BodyBlockStyle;
    image?: IImage;
    links?: ILink[];
}

export interface IImage{
    src: string;
    width: number; //the file's pixel size, so the page reserves the photo's space before it loads
    height: number;
    alt?: string; //defaults to the entry's title
}

export interface ILink{
    label: string;
    href: string;
}

export interface IProfile{
    name: string;
    role: string; //headline role and focus, shown under the name
    location: string; //where I live now and where I'm moving
}

export interface IHighlight{
    value: string;
    label: string;
}

export enum BodyBlockStyle{
    titleBlock,
    contentBlock,
    imageBlock
}

export enum SectionGroup{
    work,
    personal
}
