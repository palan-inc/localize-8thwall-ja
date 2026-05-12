/**
 * 8th Wall UI 日本語化スクリプト
 *
 * 8th Wall を読み込むより前に1回呼び出すこと。
 * MutationObserver で DOM 追加を監視し、ローディング画面・パーミッションダイアログ・
 * エラー画面のテキストを日本語に書き換える。
 *
 * 対応画面:
 *   - デバイスモーション許可ダイアログ (.prompt-box-8w)
 *   - カメラ許可エラー (iOS / Android)
 *   - マイク許可エラー (iOS / Android)
 *   - モーション権限拒否 (汎用 / iOS)
 *   - モーションセンサー有効化案内 (iOS)
 *   - ワールドトラッキングエラー
 */
const localize8thWallJa = () => {
  const setText = (el, value, { useHtml = false } = {}) => {
    if (!el || value == null) return
    if (useHtml) el.innerHTML = value
    else el.innerText = value
  }

  const replaceListItems = (ol, items) => {
    if (!ol || !Array.isArray(items)) return
    const lis = ol.children
    for (let i = 0; i < items.length && i < lis.length; i++) {
      if (items[i] != null) lis[i].innerHTML = items[i]
    }
  }

  const safe = (fn) => {
    try { fn() } catch (e) { console.warn('[localize8thWallJa]', e) }
  }

  // --- デバイスモーション許可ダイアログ (.prompt-box-8w) ---
  const translateMotionPrompt = () => safe(() => {
    const box = document.getElementsByClassName('prompt-box-8w')[0]
    if (!box) return
    setText(box.firstChild,
      '体験するためには、デバイス搭載のセンサーの使用が必要となります。<br>ポップアップに従い、許可を押してください。',
      { useHtml: true })
    const btns = box.getElementsByClassName('prompt-button-8w')
    if (btns.length >= 1) setText(btns[0], '拒否')
    if (btns.length >= 2) setText(btns[1], '許可')
  })

  // --- カメラ許可リクエスト (#requestingCameraPermissions) ---
  const translateCameraPermissionsRequest = () => safe(() => {
    const el = document.getElementById('requestingCameraPermissions')
    if (!el) return
    // テキストノード（img の後ろ）を探して書き換え
    for (const child of el.childNodes) {
      if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
        child.textContent = '「許可」をタップしてARを体験'
        break
      }
    }
  })

  // --- カメラ許可エラー iOS ---
  const translateCameraErrorIos = () => safe(() => {
    const screen = document.getElementById('cameraPermissionsErrorApple')
    if (!screen) return
    setText(document.getElementById('cameraPermissionsErrorAppleMessage'),
      'ページを再読み込みして\nカメラへのアクセスを許可してください。')
    const bottom = screen.querySelector('.bottom-message')
    if (bottom) bottom.style.display = 'none'
  })

  // --- カメラ許可エラー Android ---
  const translateCameraErrorAndroid = () => safe(() => {
    const screen = document.getElementById('cameraPermissionsErrorAndroid')
    if (!screen) return
    setText(screen.querySelector('.loading-error-header'),
      '以下の手順で\nカメラの使用を許可してください')
    replaceListItems(screen.querySelector('.loading-error-instructions'), [
      // 0,1: 共通
      "<img class='foreground-image' src='//cdn.8thwall.com/web/img/loading/v2/dots.svg'>右上のメニューアイコンをタップ",
      "<span class='highlight'>「設定」</span>をタップ",
      // 2-5: Chrome 系
      "<span class='highlight'>「サイトの設定」</span>を選択",
      "<span class='highlight'>「カメラ」</span>を選択",
      "<span class='highlight'>「ブロック」</span>欄に該当URLが入っていればタップ",
      "<span class='highlight'>「許可」</span>に切り替え、ページを再読み込み",
      // 6-9: Samsung Internet
      "<span class='highlight'>「拡張機能」</span>を選択",
      "<span class='highlight'>「Webサイトデータを管理」</span>を選択",
      '該当URLを長押しして選択',
      "<span class='highlight'>「削除」</span>を選択",
    ])
    const footer = screen.querySelector('.loading-error-footer')
    if (footer) {
      footer.innerHTML =
        "<img class='foreground-image' style='transform: rotate(130deg);' src='//cdn.8thwall.com/web/img/loading/v2/reload.svg'>設定後はページを再読み込みしてください"
    }
  })

  // --- マイク許可エラー iOS ---
  const translateMicrophoneErrorIos = () => safe(() => {
    const screen = document.getElementById('microphonePermissionsErrorApple')
    if (!screen) return
    setText(document.getElementById('microphonePermissionsErrorAppleMessage'),
      'ページを再読み込みして\nカメラとマイクへのアクセスを許可してください。')
    const bottom = screen.querySelector('.bottom-message')
    if (bottom) bottom.style.display = 'none'
  })

  // --- マイク許可エラー Android ---
  const translateMicrophoneErrorAndroid = () => safe(() => {
    const screen = document.getElementById('microphonePermissionsErrorAndroid')
    if (!screen) return
    setText(screen.querySelector('.loading-error-header'),
      '以下の手順で\nマイクの使用を許可してください')
    replaceListItems(screen.querySelector('.loading-error-instructions'), [
      "<img class='foreground-image' src='//cdn.8thwall.com/web/img/loading/v2/dots.svg'>右上のメニューアイコンをタップ",
      "<span class='highlight'>「設定」</span>をタップ",
      "<span class='highlight'>「サイトの設定」</span>を選択",
      "<span class='highlight'>「マイク」</span>を選択",
      "<span class='highlight'>「ブロック」</span>欄に該当URLが入っていればタップ",
      "<span class='highlight'>「許可」</span>に切り替え、ページを再読み込み",
      "<span class='highlight'>「拡張機能」</span>を選択",
      "<span class='highlight'>「Webサイトデータを管理」</span>を選択",
      '該当URLを長押しして選択',
      "<span class='highlight'>「削除」</span>を選択",
    ])
    const footer = screen.querySelector('.loading-error-footer')
    if (footer) {
      footer.innerHTML =
        "<img class='foreground-image' style='transform: rotate(130deg);' src='//cdn.8thwall.com/web/img/loading/v2/reload.svg'>設定後はページを再読み込みしてください"
    }
  })

  // --- モーション権限拒否 (汎用) ---
  const translateUserPromptError = () => safe(() => {
    const screen = document.getElementById('userPromptError')
    if (!screen) return
    setText(screen.querySelector('h1'), 'モーションセンサーの使用が拒否されました')
    setText(screen.querySelector('p'),
      'このページを楽しむにはデバイスモーションセンサーの使用を許可する必要があります。\n\n以下の「再読み込み」ボタンからページを再読み込みして、モーションセンサー（モーションと画面の向き）の使用を許可してください。')
    setText(screen.querySelector('button'), '再読み込み')
  })

  // --- モーション権限拒否 iOS ---
  const translateMotionPermissionsErrorIos = () => safe(() => {
    const screen = document.getElementById('motionPermissionsErrorApple')
    if (!screen) return
    setText(screen.querySelector('h1'), 'モーションセンサーの使用が拒否されました')
    const ps = screen.getElementsByTagName('p')
    if (ps[0]) setText(ps[0],
      'Safari アプリケーションを再起動の上、再度アクセスしてからモーションセンサー（モーションと画面の向き）の使用を許可してください。')
    if (ps[1]) ps[1].style.display = 'none'
  })

  // --- デバイスモーション有効化案内 iOS ---
  const translateDeviceMotionErrorIos = () => safe(() => {
    const screen = document.getElementById('deviceMotionErrorApple')
    if (!screen) return
    setText(screen.querySelector('.loading-error-header'), 'モーションセンサーの使用を許可してください')
    replaceListItems(screen.querySelector('.loading-error-instructions'), [
      "<img src='https://cdn.8thwall.com/web/img/loading/v1/settings-icon-ios.png' style='max-height: 4vh'><b>設定アプリを開く</b>",
      "<img src='https://cdn.8thwall.com/web/img/loading/v1/safari-icon.png' style='max-height: 4vh'><b>Safari を選択</b>",
      "<span class='highlight'>モーションと画面の向きのアクセス</span>をオンに",
      "ページを再読み込み <img class='foreground-image' style='transform: rotate(130deg);' src='//cdn.8thwall.com/web/img/loading/v2/reload.svg'>",
    ])
  })

  // --- ワールドトラッキングエラー ---
  const translateWorldTrackingError = () => safe(() => {
    const screen = document.getElementById('cameraSelectionWorldTrackingError')
    if (!screen) return
    setText(screen.querySelector('.error-text-header'), '問題が発生しました。ページを再読み込みしてください')
  })

  // --- MutationObserver ---
  const onLoadingContainer = () => {
    translateCameraPermissionsRequest()
    translateCameraErrorIos()
    translateCameraErrorAndroid()
    translateMicrophoneErrorIos()
    translateMicrophoneErrorAndroid()
    translateUserPromptError()
    translateMotionPermissionsErrorIos()
    translateDeviceMotionErrorIos()
    translateWorldTrackingError()
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== 'childList') continue
      for (const node of mutation.addedNodes) {
        if (!(node instanceof HTMLElement)) continue
        if (node.classList && node.classList.contains('prompt-box-8w')) {
          translateMotionPrompt()
        }
        if (node.id === 'loadingContainer') {
          onLoadingContainer()
        }
      }
    }
  })

  const start = (root) => {
    observer.observe(root, { childList: true, subtree: true })
    if (document.getElementById('loadingContainer')) onLoadingContainer()
    if (document.getElementsByClassName('prompt-box-8w').length > 0) translateMotionPrompt()
  }

  if (document.body) {
    start(document.body)
  } else {
    document.addEventListener('DOMContentLoaded', () => start(document.body))
  }

  // 10秒後に自動切断
  const timeoutId = setTimeout(() => observer.disconnect(), 10000)

  return {
    disconnect: () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    },
  }
}
