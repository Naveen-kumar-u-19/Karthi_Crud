const router = require('express').Router();
const UserModel = require('../model/user.model');


const getUser = async (req, res) => {

    try{
        const getUser = await UserModel.findAndCountAll();
        return res.status(200).json({
            status: 200,
            result: getUser,
            message: 'Get user successfully!'
        });
    }
    catch(error){
         return res.status(400).json({
            status: 400,
            detail: err,
            message: 'Something went wrong!'
        });
    }
}

const createUser = async (req, res) => {

    try {
        if (!req.body) {
            return res.status(400).json({
                status: 400,
                message: 'Body is missing'
            });
        }

        const body = req.body;

        const createUser = await UserModel.create(body);

        res.status(200).json({
            status: 200,
            result: createUser,
            message: 'User created successfully!'
        });

    }
    catch (err) {
        return res.status(400).json({
            status: 400,
            detail: err,
            message: 'Something went wrong!'
        });
    }



}

router.get('/', getUser);
router.post('', createUser);

module.exports = router;
