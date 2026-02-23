const { error } = require('ajv/dist/vocabularies/applicator/dependencies');
const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


//registro

const register = async( req, res)=> {
    const {name, lastName, email, password} = req.body; 


try{ 
// 1. verificar si el email ya existe

const userExists = await pool.query(
    'SELECT id FROM users WHERE email_user = $1',
    [email]
);

if (userExists.rows.length > 0) {
    return res.status(400).json({error: 'El email ya esta registrado'});
}

// 2. Hashear la el password (el 10 es el 'salt rounds), mas alto = mas seguro pero mas lento

const hashedPassword = await bcrypt.hash(password, 10);

// 3. Guardar en la base de datos
const newUser = await pool.query(
    'INSERT INTO users (name_user, last_name, email_user, password_user) VALUES ($1, $2, $3, $4) RETURNING id, name_user, last_name, email_user',
    [name, lastName, email, hashedPassword]
);

res.status(201).json({
    message: 'Usuario creado correctamente',
    user: newUser.rows[0]
});

} catch (error){
    res.status(500).json({error: error.message});
}
};


//Login 

const login = async (req, res)=> {
    const {email,password} = req.body;

    try{
        // 1. Buscar el usuario por email
        const result = await pool.query(
            'SELECT * FROM users WHERE email_user = $1', [email]
        )

    if (result.rows.length === 0){
        return res.status(401).json({error: 'Credenciales incorrectas'});
    }

    const user = result.rows[0];

    // 2. Comparar password con el hash guardado

    const passwordMatch = await bcrypt.compare( password, user.password_user);

    if (!passwordMatch){
        return res.status(401).json({error: 'Credenciales incorrectas'});
    }

    //3. Crear el token JWT

    const token = jwt.sign(
        {id: user.id, email: user.email}, // payload: datos dentro del token
        process.env.JWT_SECRET,           // clave secreta para firmarlo
        {expiresIn: '24h'}                 // expira en 24 horas

    );

    res.json({
        message: 'Login Exitoso',
        token,
        user: {id: user.id, name: user.name, lastName: user.lastName, email: user.email}
    });



    }catch(error){
        res.status(500).json({error: error.message});
    }
};

module.exports = { register, login};