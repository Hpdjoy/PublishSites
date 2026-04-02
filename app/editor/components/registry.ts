"use client";

import React from "react";
import { Block, BlockStyle } from "./types";

export interface ComponentRegistration {
  type: string;
  label: string;
  category: "Basic" | "Layout" | "Interactive" | "Media";
  defaultData: Record<string, any>;
  defaultStyle?: BlockStyle;
  defaultSize: { width: number | string; height: number | string };
  renderEditor: (props: { block: Block; onUpdateData: (key: string, value: any) => void }) => React.ReactNode;
  renderConfig: (props: { block: Block; onUpdateData: (key: string, value: any) => void }) => React.ReactNode;
  renderPublic: (props: { block: Block }) => React.ReactNode;
}

class Registry {
  private components = new Map<string, ComponentRegistration>();

  register(component: ComponentRegistration) {
    this.components.set(component.type, component);
  }

  get(type: string): ComponentRegistration | undefined {
    return this.components.get(type);
  }

  getAll(): ComponentRegistration[] {
    const arr: ComponentRegistration[] = [];
    this.components.forEach(val => arr.push(val));
    return arr;
  }

  getByCategory() {
    const categories: Record<string, ComponentRegistration[]> = {
      Basic: [],
      Layout: [],
      Interactive: [],
      Media: [],
    };
    this.components.forEach(comp => {
      if (!categories[comp.category]) categories[comp.category] = [];
      categories[comp.category].push(comp);
    });
    return categories;
  }
}

export const componentRegistry = new Registry();
