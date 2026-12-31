const ENDPOINT = 'https://elfuazskmkubzluekrok.supabase.co/functions/v1/gumroad-claim'

const texts = {
  en: {
    title: 'Get your Vylite key',
    intro: 'For purchases made on Gumroad. Paste the license key from your Gumroad receipt to get the key you enter in Vylite.',
    label: 'License key on your Gumroad receipt',
    submit: 'Get my Vylite key',
    working: 'Checking…',
    yourKey: 'Your Vylite key',
    copy: 'Copy',
    copied: 'Copied',
    next: 'Enter this key in Vylite and choose Activate. You can come back to this page and get the same key again.',
    help: 'Something not working? Send a DM on X to',
    errors: {
      INVALID_CODE: 'Check the license key. It has four groups of eight characters.',
      CODE_NOT_FOUND: 'Gumroad does not recognise this license key. Copy it again from your receipt.',
      PURCHASE_REVERSED: 'This purchase was refunded or is under dispute, so a key cannot be issued.',
      LICENSE_INACTIVE: 'The Vylite key for this purchase is no longer active.',
      GUMROAD_UNAVAILABLE: 'Gumroad did not respond. Wait a minute and try again.'
    },
    failed: 'The key could not be issued. Wait a minute and try again.'
  },
  ja: {
    title: 'Vylite のキーを受け取る',
    intro: 'Gumroad で購入した方のページです。Gumroad の領収メールにある License key を貼り付けると、Vylite に入力するキーが表示されます。',
    label: 'Gumroad の領収メールにある License key',
    submit: 'キーを表示する',
    working: '確認中…',
    yourKey: 'Vylite のキー',
    copy: 'コピー',
    copied: 'コピーしました',
    next: 'このキーを Vylite に入力して認証してください。このページでもう一度同じ操作をすれば、同じキーを確認できます。',
    help: 'うまくいかない時は X の DM へ:',
    errors: {
      INVALID_CODE: 'License key を確認してください。8 文字ずつ 4 つに区切られています。',
      CODE_NOT_FOUND: 'Gumroad で確認できない License key です。領収メールからもう一度コピーしてください。',
      PURCHASE_REVERSED: '返金済み、または異議申し立て中の購入のため、キーを発行できません。',
      LICENSE_INACTIVE: 'この購入のキーは無効になっています。',
      GUMROAD_UNAVAILABLE: 'Gumroad から応答がありません。1 分ほど待って、もう一度お試しください。'
    },
    failed: 'キーを発行できませんでした。1 分ほど待って、もう一度お試しください。'
  }
}

const language = navigator.language.startsWith('ja') ? 'ja' : 'en'
const text = texts[language]
const element = (id) => document.getElementById(id)

const claim = async (code) => {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code })
  })
  const body = await response.json()
  if (response.ok) return { key: body.license_key }
  return { message: text.errors[body.error] ?? text.failed }
}

const show = ({ key, message }) => {
  element('result').hidden = !key
  element('error').hidden = Boolean(key)
  element('key').textContent = key ?? ''
  element('error').textContent = message ?? ''
}

const onSubmit = async (event) => {
  event.preventDefault()
  const button = element('submit')
  button.disabled = true
  button.textContent = text.working
  show(await claim(element('code').value.trim()).catch(() => ({ message: text.failed })))
  button.disabled = false
  button.textContent = text.submit
}

const onCopy = async () => {
  await navigator.clipboard.writeText(element('key').textContent)
  element('copy').textContent = text.copied
}

document.documentElement.lang = language
document.title = text.title
document.querySelectorAll('[data-text]').forEach((node) => {
  node.textContent = text[node.dataset.text]
})
element('error').hidden = true
element('form').addEventListener('submit', onSubmit)
element('copy').addEventListener('click', onCopy)
