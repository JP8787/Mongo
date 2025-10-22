import express from 'express';

const router = express.Router();

router.post("/users", async (req, res) => {

    try {
       await userSchema.validateAsync(req.body);
       const hashedPassword = await bcrypt.hash(req.body.password, 10);
       const newUser = new userSchema({...req.body, password: hashedPassword});
       const user = await newUser.save();
       res.json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json(error)
    }
  
});

router.get("/users", async (req, res) => {
    UserActivation.find()
    .then((data) => res.json(data))
    .catch((error) => res.json({ message: error }));
});



router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserActivation.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        res.status(200).json({ message: "Inicio de sesión exitoso" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error en el servidor" });
    }

});


router.get("/users/:id", async (req, res) => {
    const { id } = req.params;
    User
    .findById(id)
    .then((data) => res.json(data))
    .catch((error) => res.json({ message: error }));
});