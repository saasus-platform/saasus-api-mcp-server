/**
 * Update Pricing Plan
 * Update a pricing plan.

 */
import { createExecuteFunction } from "../../common/executeFunction.js";

const executeFunction = createExecuteFunction(
  'https://api.saasus.io/v1/pricing',
  'patch',
  '/plans/{plan_id}',
  [{"name":"plan_id","type":"string","required":true,"description":"Pricing Plan ID"}],
  [],
  {"properties":{"name":{"type":"string","example":"Standard Plan","description":"Pricing plan name","x-description-i18n":{"jpn":"料金プラン名"}},"display_name":{"type":"string","example":"スタンダードプラン","description":"Pricing plan display name","x-description-i18n":{"jpn":"料金プラン表示名"}},"description":{"type":"string","example":"Standard Plan for normal use","description":"Pricing plan description","x-description-i18n":{"jpn":"料金プラン説明"}},"menu_ids":{"type":"array","items":{"type":"string","example":"69e732d6-8ecc-45c4-c2eb-8438f7ffe775","description":"Universally Unique Identifier","x-description-i18n":{"jpn":"ユニバーサル一意識別子"}},"description":"Menu ID to be added to the pricing plan","x-description-i18n":{"jpn":"メニューID（料金プランに追加するメニューID）"}},"metering_unit_limits":{"type":"array","maxItems":99,"description":"Usage limits independent of billing. On update, omit to preserve, send an empty array to clear, or provide the complete replacement list.","x-description-i18n":{"jpn":"請求とは独立した利用上限の一覧です。更新時に省略すると現在の設定を維持し、空配列を指定するとすべて解除します。値を指定すると一覧全体を置き換えます。"},"items":{"title":"Metering Unit Limit","x-title-i18n":{"jpn":"計測ユニットの利用上限"},"type":"object","properties":{"metering_unit_name":{"type":"string","minLength":1,"description":"Name of an existing metering unit","x-description-i18n":{"jpn":"登録済みの計測ユニット名"}},"upper_count":{"type":"integer","format":"int64","minimum":1,"description":"Usage limit for the metering unit","x-description-i18n":{"jpn":"計測ユニットの利用上限値"}}},"required":["metering_unit_name","upper_count"]}}},"required":["name","display_name","description","menu_ids"]},
  'updatePricingPlan'
);

/**
 * ツール設定
 */
const apiTool = {
  function: executeFunction,
  httpMethod: 'patch',
  definition: {
    type: 'function',
    function: {
      name: 'updatepricingplan',
      description: `Update Pricing Plan: Update a pricing plan. `,
      parameters: {
      "type": "object",
      "properties": {
            "plan_id": {
                  "type": "string",
                  "description": "Pricing Plan ID"
            },
            "name": {
                  "type": "string",
                  "description": "Pricing plan name"
            },
            "display_name": {
                  "type": "string",
                  "description": "Pricing plan display name"
            },
            "description": {
                  "type": "string",
                  "description": "Pricing plan description"
            },
            "menu_ids": {
                  "type": "array",
                  "description": "Menu ID to be added to the pricing plan",
                  "items": {
                        "type": "string",
                        "example": "69e732d6-8ecc-45c4-c2eb-8438f7ffe775",
                        "description": "Universally Unique Identifier",
                        "x-description-i18n": {
                              "jpn": "ユニバーサル一意識別子"
                        }
                  }
            },
            "metering_unit_limits": {
                  "type": "array",
                  "description": "Usage limits independent of billing. On update, omit to preserve, send an empty array to clear, or provide the complete replacement list.",
                  "items": {
                        "title": "Metering Unit Limit",
                        "x-title-i18n": {
                              "jpn": "計測ユニットの利用上限"
                        },
                        "type": "object",
                        "properties": {
                              "metering_unit_name": {
                                    "type": "string",
                                    "minLength": 1,
                                    "description": "Name of an existing metering unit",
                                    "x-description-i18n": {
                                          "jpn": "登録済みの計測ユニット名"
                                    }
                              },
                              "upper_count": {
                                    "type": "integer",
                                    "format": "int64",
                                    "minimum": 1,
                                    "description": "Usage limit for the metering unit",
                                    "x-description-i18n": {
                                          "jpn": "計測ユニットの利用上限値"
                                    }
                              }
                        },
                        "required": [
                              "metering_unit_name",
                              "upper_count"
                        ]
                  }
            }
      },
      "required": [
            "plan_id",
            "name",
            "display_name",
            "description",
            "menu_ids"
      ]
}
    }
  }
};

export { apiTool };
