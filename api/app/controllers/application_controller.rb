class ApplicationController < ActionController::API
  class ApiError < StandardError
    attr_reader :status, :code

    def initialize(message, status: :unprocessable_entity, code: nil)
      super(message)
      @status = status
      @code = code
    end
  end

  before_action :authenticate!
  around_action :with_user_context
  before_action :enforce_read_only! # después del contexto: el mensaje sale en el idioma de la interfaz

  rescue_from ApiError, with: ->(e) { render_error(e.message, e.status, code: e.code) }
  rescue_from ActiveRecord::RecordNotFound, with: ->(_) { render_error(I18n.t("errors.not_found"), :not_found) }
  rescue_from ActionController::ParameterMissing, with: ->(e) { render_error(e.message, :bad_request) }
  rescue_from ActiveRecord::RecordInvalid do |e|
    render json: { error: e.record.errors.full_messages.to_sentence, details: e.record.errors.to_hash }, status: :unprocessable_entity
  end

  # impersonator: el administrador que está actuando como current_user (nil en una sesión normal)
  attr_reader :current_user, :impersonator

  private

  def impersonating? = impersonator.present?

  # La impersonación es de solo lectura: se rechaza todo lo que no sea GET/HEAD
  def enforce_read_only!
    reject_write! if impersonating? && !request.get? && !request.head?
  end

  def reject_write!
    raise ApiError.new(I18n.t("errors.impersonation_read_only"), status: :forbidden, code: "impersonation_read_only")
  end

  def authenticate!
    token = request.authorization.to_s[/\ABearer (.+)\z/, 1]
    payload = token && JsonWebToken.decode(token)
    @current_user = payload && session_user(payload["sub"], payload)
    if @current_user && payload["act"]
      # La impersonación deja de valer si quien actúa ya no es administrador o si el usuario pasa a serlo
      @impersonator = session_user(payload["act"], payload)
      @current_user = nil unless @impersonator&.admin? && !@current_user.admin?
    end
    render_error(I18n.t("errors.unauthorized"), :unauthorized) unless @current_user
  end

  def session_user(id, payload)
    user = User.find_by(id: id)
    return if user.nil? || user.disabled? # una cuenta desactivada pierde sus sesiones al momento
    # Restablecer la contraseña cierra las sesiones anteriores
    return if user.password_changed_at && payload["iat"].to_i < user.password_changed_at.to_i

    user
  end

  # Usa la zona horaria del navegador (para rachas y estadísticas diarias)
  # y el idioma de interfaz del usuario para los mensajes.
  def with_user_context(&)
    zone = ActiveSupport::TimeZone[request.headers["X-Timezone"].to_s] || Time.zone
    locale = current_user&.ui_language || http_locale
    Time.use_zone(zone) { I18n.with_locale(locale, &) }
  end

  def http_locale
    request.headers["Accept-Language"].to_s.start_with?("en") ? :en : :es
  end

  def render_error(message, status = :unprocessable_entity, code: nil)
    render json: { error: message, code: code }.compact, status: status
  end

  def language_param
    @language_param ||= Language.find(params.require(:language_id))
  end
end
