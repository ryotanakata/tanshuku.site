Rails.application.routes.draw do
  root "pages#index"

  # 下層ページ（React を事前描画して返す。短縮コードは大文字と数字の6文字なので、小文字のパスとは衝突しない）
  get "safety", to: "pages#safety", as: :safety
  get "guide/qr", to: "pages#guide_qr", as: :guide_qr
  get "terms", to: "pages#terms", as: :terms

  # API routes for URL shortening
  namespace :api do
    get "urls/test", to: "urls#test"
    resources :urls, only: [ :create ]
  end

  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # ========================================
  # Short URL Redirect Routes
  # ========================================
  # This route handles redirecting short URLs (e.g., /ABC123 or /ABC123/) to their original URLs
  # The route must be placed last to avoid conflicts with other routes
  #
  # Example usage:
  # - User visits: /ABC123 or /ABC123/
  # - RedirectsController#show is called with short_code: "ABC123"
  # - User is redirected to the original URL
  get ":short_code", to: "redirects#show", as: :short, constraints: { short_code: /[A-Z0-9]{6}/ }
  get ":short_code/", to: "redirects#show", as: :short_with_slash, constraints: { short_code: /[A-Z0-9]{6}/ }
end
