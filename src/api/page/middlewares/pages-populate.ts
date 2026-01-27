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
            socialNavigation: {
                populate: {
                    links: {
                        populate: {icon: true}
                    }
                },
            },
            legalNavigation: {
                populate: {
                    links: {
                        populate: {icon: true}
                    }
                },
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
