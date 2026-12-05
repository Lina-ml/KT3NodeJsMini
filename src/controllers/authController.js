import tokenService
 from "../token/tokenService.js";
 import User from "../modele/User.js";
 import passwordService from "../token/passwordService.js";
class AuthController {
    async register(req, res) {
      try {
        const { firstName, lastName, email, password, avatar, role } = req.body;
  
        if (!firstName || !lastName || !email || !password) {
          return res.status(400).json({ message: "Заполните все поля" });
        }
  
        const condidate = await User.findOne({ email });
  
        if (condidate) {
          return res.status(400).json({ message: "Email занят" });
        }
  
        const hashPassword = await passwordService.hashPassword(password);
  
        const user = await User.create({
          firstName,
          lastName,
          email,
          password: hashPassword,
          avatar,
          role: "user",
        });
  
        const token = tokenService.generateToken(user._id)
  
        res.status(200).json({
          token,
          user: {
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              avatar: user.avatar,
              role: user.role
          }
        });
      } catch (err) {
        res.status(500).json("Ошибка при регистрации");
      }
    }
    async login(req, res){
      try {
        const {email, password} = req.body
  
        if(!email || !password){
          return res.status(400).json({message:"Email и пароль обязательны!"})
        }
  
        const user = await User.findOne({email}).select("+password")
  
        if(!user){
          return res.status(400).json({message: "неверные данные"})
        }
  
        const ok = await passwordService.comparePassword(password, user.password)
  
        if(!ok){
          return res.status(400).json({message: "неверные данные"})
        }
  
        const token = tokenService.generateToken(user._id)
        res.status(200).json({
          token,
          user: {
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              avatar: user.avatar,
              role: user.role
          }
        })
  
  
  
      } catch (error) {
        res.status(500).json({message: "Ошибка при авторизации"})
      }
    }
  
    async getMe(req, res){
      const {_id, firstName, lastName, email, avatar, role} = req.user
  
      res.json({id: _id, firstName, lastName, email, avatar, role})
    }
  }
  
  export default new AuthController()  