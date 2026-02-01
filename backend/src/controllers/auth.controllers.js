import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../models/index.js'
import ApiError from '../utils/ApiError.js'
import { generateTokens } from '../utils/token.js'

export const register = async (req, res, next) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return next(ApiError.BadRequest('Email and password required'))
    }

    const candidate = await User.findOne({ where: { email } })
    if (candidate) {
      return next(ApiError.BadRequest('User already exists'))
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      password: hash
    })

    return res.status(201).json({
      id: user.id,
      email: user.email
    })
  } catch (e) {
    console.error(e)
    return next(ApiError.internal(e.message))
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ where: { email } })
    if (!user) {
      return next(ApiError.notFound('User not found'))
    }

    const isValid = await bcrypt.compare(password, user.password)
    if (!isValid) {
      return next(ApiError.unauthorized('Wrong password'))
    }

    const { accessToken, refreshToken } = generateTokens(user.id)

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return res.json({ accessToken })
  } catch (e) {
    console.error(e)
    return next(ApiError.internal('Login error'))
  }
}

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.cookies

    if (!refreshToken) {
      return next(ApiError.unauthorized())
    }

    const payload = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    )

    const user = await User.findByPk(payload.id)
    if (!user) {
      return next(ApiError.unauthorized())
    }

    const tokens = generateTokens(user.id)

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return res.json({ accessToken: tokens.accessToken })
  } catch (e) {
    return next(ApiError.unauthorized())
  }
}

export const logout = (req, res) => {
  res.clearCookie('refreshToken')
  return res.json({ message: 'Logged out' })
}
