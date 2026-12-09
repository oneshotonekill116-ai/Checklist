// 管理者が設定する公開用情報。実名、パスワード、秘密鍵は絶対に書かない。
self.GH_CONFIG = {
  productionUrl: '', // 会社限定の Apps Script /exec URL
  firebase: {apiKey:'',authDomain:'',projectId:'',messagingSenderId:'',appId:''},
  vapidKey: '' // Firebaseの公開Web Push証明書鍵
};
