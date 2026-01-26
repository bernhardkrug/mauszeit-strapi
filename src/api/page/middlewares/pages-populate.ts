/**
 * `pages-populate` middleware
 */

import type {Core} from '@strapi/strapi';

const queryObject = {
    header: {
        populate: {
            logo: true,
            navigation: {
                populate: {links: true},
            },
        }
    }
}

export default (config, {strapi}: { strapi: Core.Strapi }) => {
    return async (ctx, next) => {
        ctx.query.populate = queryObject;
        await next();
    };
};
