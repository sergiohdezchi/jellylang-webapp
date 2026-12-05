module JsonWebToken
  ALGORITHM = "HS256".freeze
  TTL = 30.days
  IMPERSONATION_TTL = 1.hour

  module_function

  # Con actor_id, el token es de impersonación: "act" es el administrador que actúa como "sub", y caduca pronto.
  def encode(user_id, actor_id: nil)
    ttl = actor_id ? IMPERSONATION_TTL : TTL
    claims = { sub: user_id, act: actor_id, iat: Time.current.to_i, exp: ttl.from_now.to_i }.compact
    JWT.encode(claims, secret, ALGORITHM)
  end

  def decode(token)
    JWT.decode(token, secret, true, algorithm: ALGORITHM).first
  rescue JWT::DecodeError
    nil
  end

  def secret
    ENV["JWT_SECRET"].presence || Rails.application.secret_key_base
  end
end
