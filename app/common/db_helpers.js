// const { Validator } = require('node-input-validator');
const sequelize = require('../../config/db');
const helpers = require("./helpers");
const User = require("../models/User");
const moment = require("moment");

const { fn, col, literal, Op, Sequelize, where } = require("sequelize");

module.exports = {
  paginateView: async function (table, options = {}, page = 1, limit = 40) {
    const offset = (page - 1) * limit;
    const where = options.where || {};
    const order = options.order || [['created_at', 'DESC']];
    const groupBy = options.groupBy || null;

    const replacements = { limit, offset };
    let paramIndex = 0;

    const buildCondition = (key, operator, value) => {
      const paramKey = `param_${paramIndex++}`;
      let sqlOp;

      switch (operator) {
        case 'ne': sqlOp = '!='; break;
        case 'like': sqlOp = 'LIKE'; break;
        case 'gt': sqlOp = '>'; break;
        case 'lt': sqlOp = '<'; break;
        case 'gte': sqlOp = '>='; break;
        case 'lte': sqlOp = '<='; break;
        case 'in':
          if (!Array.isArray(value) || value.length === 0) return '0=1'; // empty IN list is always false
          const inParams = value.map(v => {
            const pk = `param_${paramIndex++}`;
            replacements[pk] = v;
            return `:${pk}`;
          });
          return `${key} IN (${inParams.join(', ')})`;
          break;
        default: sqlOp = '='; break;
      }

      replacements[paramKey] = value;
      return `${key} ${sqlOp} :${paramKey}`;
    };

    const parseWhere = (whereObj) => {
      const clauses = [];

      for (const key in whereObj) {
        const value = whereObj[key];

        if (key === '$or' || key === '$and') {
          const logic = key === '$or' ? 'OR' : 'AND';
          const nestedClauses = value.map(parseWhere).filter(Boolean);
          if (nestedClauses.length) {
            clauses.push(`(${nestedClauses.join(` ${logic} `)})`);
          }
        } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          for (const op in value) {
            clauses.push(buildCondition(key, op, value[op]));
          }
        } else {
          clauses.push(buildCondition(key, '=', value));
        }
      }

      return clauses.join(' AND ');
    };

    const whereClauseBody = parseWhere(where);
    const whereClause = whereClauseBody ? `WHERE ${whereClauseBody}` : '';
    const groupClause = groupBy ? `GROUP BY ${groupBy}` : '';

    const orderClause = order.length
      ? `ORDER BY ${order.map(([col, dir]) => `${col} ${dir.toUpperCase()}`).join(', ')}`
      : '';

    const rows = await sequelize.query(
      `
      SELECT * FROM ${table}
      ${whereClause}
      ${groupClause}
      ${orderClause}
      LIMIT :limit OFFSET :offset
      `,
      {
        replacements,
        type: sequelize.QueryTypes.SELECT
      }
    );

    const countResult = await sequelize.query(
      `
  SELECT COUNT(*) AS total FROM (
      SELECT 1
      FROM ${table}
      ${whereClause}
      ${groupClause}
  ) AS sub
  `,
      {
        replacements,
        type: sequelize.QueryTypes.SELECT
      }
    );

    const total = countResult[0]?.total || 0;

    return {
      status: 'success',
      message: rows.length === 0 ? 'No data found' : '',
      data: rows,
      meta: {
        totalItems: total,
        totalPages: Math.ceil(total / limit),
        currentPage: rows.length === 0 ? 0 : page,
        perPage: limit
      }
    };
  },

  findBySLUG: async function (model, slug, submodels = []) {
    try {
      const data = await model.findOne({
        include: submodels, // dynamically include associations
        where: { slug: slug }

      });

      if (!data) {
        return {
          status: "error",
          message: `No ${model.name} found with ID ${id}`,
          data: null,
        };
      }

      return data.get({ plain: true });
    } catch (error) {
      return {
        status: "error",
        message: error.message,
        data: null,
      };
    }
  },





}


