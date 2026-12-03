import { must } from '@quenk/must';
import { expand } from '../../../src/schema';

const sample = {
    type: 'object',
    definitions: {
        name: 'string'
    },
    properties: {
        id: 'number',

        name: '#name',

        age: {
            type: 'sum',

            anyOf: ['string', 'number']
        },

        tags: {
            type: 'array',
            items: 'string'
        },

        owner: {
            type: 'sum',

            anyOf: ['string', { type: 'array', items: 'number' }]
        },

        flags: {
            type: 'object',
            additionalProperties: 'number'
        }
    }
};

const expanded = {
    type: 'object',
    definitions: {
        name: {
            type: 'string'
        }
    },
    properties: {
        id: {
            type: 'number'
        },

        name: {
            type: '#name'
        },

        age: {
            type: 'sum',

            anyOf: [
                {
                    type: 'string'
                },
                {
                    type: 'number'
                }
            ]
        },

        tags: {
            type: 'array',
            items: {
                type: 'string'
            }
        },

        owner: {
            type: 'sum',

            anyOf: [
                { type: 'string' },

                { type: 'array', items: { type: 'number' } }
            ]
        },

        flags: {
            type: 'object',
            additionalProperties: {
                type: 'number'
            }
        }
    }
};

describe('schema', () => {
    describe('expand', () => {
        it('should expand all supported places', () => {
            must(expand(sample)).equate(expanded);
        });
    });
});
