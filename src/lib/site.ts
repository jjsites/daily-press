import config from '../../site.config.json';

export const site = config;
export const biz = config.business;

/** Prefix a public asset path with the deploy base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export const money = (n: number) => `$${n.toFixed(2)}`;
