require_relative "boot"

require "rails"
# Pick the frameworks you want:
require "active_model/railtie"
require "active_job/railtie"
require "active_record/railtie"
require "active_storage/engine"
require "action_controller/railtie"
require "action_mailer/railtie"
require "action_mailbox/engine"
require "action_text/engine"
require "action_view/railtie"
require "action_cable/engine"
# require "rails/test_unit/railtie"

# Require the gems listed in Gemfile, including any gems
# you've limited to :test, :development, or :production.
Bundler.require(*Rails.groups)

module TanshukuSite
  class Application < Rails::Application
    # Initialize configuration defaults for originally generated Rails version.
    config.load_defaults 8.1

    # Active Storage は使っていない（ファイルのアップロードがない）ため、画像の変換を無効にする
    # （有効のままだと image_processing gem が無いことを起動時に警告する）
    config.active_storage.variant_processor = :disabled

    # Please, add to the `ignore` list any other `lib` subdirectories that do
    # not contain `.rb` files, or that should not be reloaded or eager loaded.
    # Common ones are `templates`, `channels`, and `assets`, though it's
    # okay if you remove these.
    #
    # config.autoload_lib(ignore: %w(assets tasks))

    # Add autoload paths
    config.autoload_paths << Rails.root.join("app", "middleware")
    config.autoload_paths << Rails.root.join("lib")

    # Cloudflare経由のアクセスのみ許可
    config.cloudflare_proxied = true
  end
end
