/**
 * Update Sign-In Settings
 * Update sign-in settings, including user password requirements and refresh token validity period.

 */
import { createExecuteFunction } from "../../common/executeFunction.js";

const executeFunction = createExecuteFunction(
  'https://api.saasus.io/v1/auth',
  'put',
  '/sign-in-settings',
  [],
  [],
  {"properties":{"pkce_settings":{"title":"PKCE Settings","x-title-i18n":{"jpn":"PKCE設定"},"description":"PKCE settings for hosted login.","x-description-i18n":{"jpn":"ホスト型ログイン画面のPKCE設定"},"type":"object","properties":{"pkce_required":{"type":"boolean","description":"Whether PKCE is required at hosted login entry. Required when updating PKCE settings; defaults to false for unconfigured environments.","x-description-i18n":{"jpn":"ホスト型ログインの入口でPKCEを必須にするかどうか。PKCE設定を更新する場合は指定必須。未設定環境の取得時の既定値はfalse。"}},"pkce_start_url":{"type":"string","description":"HTTP(S) URL where the application starts PKCE. Required when updating PKCE settings. An empty string uses callback_url.","x-description-i18n":{"jpn":"アプリがPKCEを開始するHTTP(S) URL。PKCE設定を更新する場合は指定必須。空文字の場合はcallback_urlを使用する。"}}},"required":["pkce_required","pkce_start_url"]},"password_policy":{"type":"object","description":"Password Policy","x-description-i18n":{"jpn":"パスワードポリシー"},"properties":{"minimum_length":{"type":"integer","x-go-type":"uint64","example":10,"description":"Minimum number of characters","x-description-i18n":{"jpn":"最小文字数"}},"is_require_lowercase":{"type":"boolean","example":true,"description":"Contains one or more lowercase characters","x-description-i18n":{"jpn":"一文字以上の小文字を含むが設定されているか"}},"is_require_numbers":{"type":"boolean","example":true,"description":"Contains one or more numeric characters","x-description-i18n":{"jpn":"一文字以上の数字を含むが設定されているか"}},"is_require_symbols":{"type":"boolean","example":true,"description":"Contains one or more special characters","x-description-i18n":{"jpn":"一文字以上の特殊文字を含むが設定されているか"}},"is_require_uppercase":{"type":"boolean","example":true,"description":"Contains one or more uppercase letters","x-description-i18n":{"jpn":"一文字以上の大文字を含むが設定されているか"}},"temporary_password_validity_days":{"type":"integer","x-go-type":"uint64","example":10,"description":"Temporary password expiration date","x-description-i18n":{"jpn":"仮パスワードの有効期限"}}},"required":["minimum_length","is_require_lowercase","is_require_numbers","is_require_symbols","is_require_uppercase","temporary_password_validity_days"]},"device_configuration":{"type":"object","description":"Settings for remembering trusted devices","x-description-i18n":{"jpn":"信頼済みデバイスの記憶の設定"},"properties":{"device_remembering":{"type":"string","enum":["always","userOptIn","no"],"example":"always","description":"always: always remember\nuserOptIn: user opt-in\nno: don't save\n","x-description-i18n":{"jpn":"always: 常に記憶する\nuserOptIn: ユーザーオプトイン\nno: 記録しない\n"}}},"required":["device_remembering"]},"mfa_configuration":{"type":"object","description":"MFA device authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n","x-description-i18n":{"jpn":"MFAデバイス認証設定\n※ 未提供の機能のため、変更・保存はできません\n"},"properties":{"mfa_configuration":{"type":"string","enum":["on","optional"],"example":"on","description":"on: apply when all users log in\noptional: apply to individual users with MFA factor enabled\n※ The parameter is currently optional and fixed.\n","x-description-i18n":{"jpn":"on: 全ユーザーがログイン時に適用\noptional: MFA要素が有効になっている個別ユーザーに適用\n※ パラメータは現在optionalで固定となります。\n"}}},"required":["mfa_configuration"]},"recaptcha_props":{"type":"object","description":"reCAPTCHA authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n","x-description-i18n":{"jpn":"reCAPTCHA認証設定\n※ 未提供の機能のため、変更・保存はできません。\n"},"properties":{"site_key":{"type":"string","example":"ede66c43-9b9d-4222-93ed-5f11c96e08e2","description":"site key","x-description-i18n":{"jpn":"サイトキー"}},"secret_key":{"type":"string","example":"d5794b1b-5f92-4dc6-aa48-085dbb08b813","description":"secret key","x-description-i18n":{"jpn":"シークレットキー"}}},"required":["site_key","secret_key"]},"account_verification":{"type":"object","description":"Account authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n","x-description-i18n":{"jpn":"アカウント認証設定\n※ 未提供の機能のため、変更・保存はできません。\n"},"properties":{"verification_method":{"type":"string","enum":["code","link"],"example":"code","description":"code: verification code\nlink: verification link\n※ This function is not yet provided, so it cannot be changed or saved.\n","x-description-i18n":{"jpn":"code: 検証コード\nlink: 検証リンク\n※ 未提供の機能のため、変更・保存はできません\n"}},"sending_to":{"type":"string","enum":["email","sms","smsOrEmail"],"example":"email","description":"email: e-mail\nsms: SMS\nsmsOrEmail: email if SMS is not possible\n","x-description-i18n":{"jpn":"email: Eメール\nsms: SMS\nsmsOrEmail: SMS不可の場合にEメール\n"}}},"required":["verification_method","sending_to"]},"self_regist":{"type":"object","description":"self sign-up permission","x-description-i18n":{"jpn":"セルフサインアップを許可設定"},"properties":{"enable":{"type":"boolean","example":true}},"required":["enable"]},"refresh_token_validity":{"type":"object","description":"Refresh token validity period.","x-description-i18n":{"jpn":"リフレッシュトークンの有効期間"},"properties":{"value":{"type":"integer","x-go-type":"uint64","example":30,"description":"Refresh token validity value. The duration must be between 60 minutes and 10 years.\n","x-description-i18n":{"jpn":"リフレッシュトークンの有効期間の値。60分以上10年以内で指定してください。\n"}},"unit":{"type":"string","enum":["seconds","minutes","hours","days"],"example":"days","description":"Unit for the refresh token validity period.\nseconds: seconds\nminutes: minutes\nhours: hours\ndays: days\n","x-description-i18n":{"jpn":"リフレッシュトークンの有効期間の単位。\nseconds: 秒\nminutes: 分\nhours: 時間\ndays: 日\n"}}},"required":["value","unit"]}},"required":[]},
  'updateSignInSettings'
);

/**
 * ツール設定
 */
const apiTool = {
  function: executeFunction,
  httpMethod: 'put',
  definition: {
    type: 'function',
    function: {
      name: 'updatesigninsettings',
      description: `Update Sign-In Settings: Update sign-in settings, including user password requirements and refresh token validity period. `,
      parameters: {
      "type": "object",
      "properties": {
            "pkce_settings": {
                  "type": "object",
                  "description": "PKCE settings for hosted login."
            },
            "password_policy": {
                  "type": "object",
                  "description": "Password Policy"
            },
            "device_configuration": {
                  "type": "object",
                  "description": "Settings for remembering trusted devices"
            },
            "mfa_configuration": {
                  "type": "object",
                  "description": "MFA device authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n"
            },
            "recaptcha_props": {
                  "type": "object",
                  "description": "reCAPTCHA authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n"
            },
            "account_verification": {
                  "type": "object",
                  "description": "Account authentication settings\n※ This function is not yet provided, so it cannot be changed or saved.\n"
            },
            "self_regist": {
                  "type": "object",
                  "description": "self sign-up permission"
            },
            "refresh_token_validity": {
                  "type": "object",
                  "description": "Refresh token validity period."
            }
      },
      "required": []
}
    }
  }
};

export { apiTool };
