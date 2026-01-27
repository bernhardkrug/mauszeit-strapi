import type { Schema, Struct } from '@strapi/strapi';

export interface ContentHeroComponent extends Struct.ComponentSchema {
  collectionName: 'components_content_hero_components';
  info: {
    displayName: 'HeroComponent';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
    headline: Schema.Attribute.String;
  };
}

export interface ElementsImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    alt: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files'> &
      Schema.Attribute.Required;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    external: Schema.Attribute.Boolean;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images' | 'files'>;
    label: Schema.Attribute.String;
    showLabel: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'content.hero-component': ContentHeroComponent;
      'elements.image': ElementsImage;
      'elements.link': ElementsLink;
    }
  }
}
