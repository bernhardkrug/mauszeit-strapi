import type {Core} from '@strapi/strapi';

const queryObject = {
    header: {
        populate: {
            logo: true,
            navigation: {
                populate: {
                    links: {
                        populate: {icon: true}
                    }
                },
            },
        }
    },
    footer: {
        populate: {
            socialLinks: {
                populate: {icon: true}
            },
            legalLinks: {
                populate: {icon: true}
            },
        },
    },
}

export default (config, {strapi}: { strapi: Core.Strapi }) => {
    return async (ctx, next) => {
        ctx.query.populate = queryObject;
        await next();
    };
};
