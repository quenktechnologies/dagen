import { must } from '@quenk/must';
import { set } from 'property-seek';
import { check } from '../../../../src/schema/checks/builtin';

const oSchema = {
    type: 'object',

    properties: {
        object: {
            type: 'object',

            title: 'Schema',

            additonalProperties: {
                type: 'string'
            }
        },
        array: {
            type: 'array',

            items: {
                type: 'string'
            }
        },
        tuple: {
            type: 'tuple',

            items: [{ type: 'nubmer' }, { type: 'string' }, { type: 'number' }]
        },
        sum: {
            type: 'sum',

            anyOf: [{ type: 'string' }, { type: 'number' }, { type: 'boolean' }]
        }
    }
};

const sSchema = {
    type: 'sum',

    title: 'Sum',

    anyOf: [
        {
            type: 'object',

            properties: {
                one: { type: 'boolean' }
            }
        },
        {
            type: 'object',

            title: 'object',

            additionalProperties: {
                type: 'object',

                properties: { test: 'boolean' }
            }
        },
        {
            type: 'object',

            additionalProperties: {
                type: 'string'
            }
        }
    ]
};

const aSchema = {
    type: 'object',

    properties: {
        sum: {
            type: 'sum',

            anyOf: [
                { type: 'string' },

                { type: 'array', items: { type: 'string' } },

                { type: 'object', properties: { id: { type: 'number' } } }
            ]
        }
    }
};

const rSchema = {
    type: 'sum',

    title: 'Sum',

    anyOf: [
        { type: 'object', properties: { one: { type: 'boolean' } } },

        { type: 'object', additionalProperties: { type: 'string' } }
    ]
};

describe('checks', () => {
    describe('check', () => {
        it('should validate correct object schemas', () => {
            must(check(oSchema).takeRight()).equate(oSchema);
        });

        it('should invalidate incorrect object schemas', () => {
            let w = set('properties.sum.type', 'array', oSchema);
            w = set('properties.object.type', 'array', w);
            w = set('properties.tuple.type', 'array', w);
            w = set('properties.array.type', 'sum', w);
            w = set('properties.any', 'foo', w);

            must(check(w).takeLeft().explain()).equate({
                left: {
                    left: '',
                    right: {
                        properties: {
                            any: {
                                left: {
                                    left: {
                                        left: {
                                            left: {
                                                left: '',
                                                right: 'isRecord'
                                            },
                                            right: 'isRecord'
                                        },
                                        right: 'isRecord'
                                    },
                                    right: 'isRecord'
                                },
                                right: 'isRecord'
                            }
                        }
                    }
                },
                right: { type: 'eq', anyOf: 'isArray' }
            });
        });

        it('should validate correct sum schemas', () => {
            must(check(sSchema).takeRight()).equate(sSchema);
        });

        it('should validate sum schemas using anyOf', () => {
            must(check(aSchema).takeRight()).equate(aSchema);

            must(check(rSchema).takeRight()).equate(rSchema);
        });
    });
});
