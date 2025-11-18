# AngularSecurity

CSRF 防範流程:

用戶瀏覽器 → 請求 “GetToken” API  
                ↓  
後端 (GetAndStoreTokens) → 產生 RequestToken + CookieToken  
                ↓  
回應 →  
    - 設定 cookie (CookieToken)  
    - 回傳 JSON body (RequestToken)  
                ↓  
前端 (JS) 讀 cookie /讀 body token  
                ↓  
前端發送有風險的 API 請求 (例如 POST)  
    → 帶著 cookie (自動)  
    → 帶著 header (RequestToken)  
                ↓  
後端驗證 → 比對 cookieToken 和 headerToken → 驗證通過 or 拒絕  