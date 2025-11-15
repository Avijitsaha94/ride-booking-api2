import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt, StrategyOptions } from 'passport-jwt';
import { config } from './env';
import User from '../modules/user/user.model';

const options: StrategyOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwt.secret,
};

passport.use(
  new JwtStrategy(options, async (payload, done) => {
    try {
      const user = await User.findById(payload.id).select('-password');
      
      if (!user) {
        return done(null, false);
      }

      if (user.isBlocked) {
        return done(null, false);
      }

      return done(null, {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      });
    } catch (error) {
      return done(error, false);
    }
  })
);

export default passport;