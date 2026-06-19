const {Ratelimit} = require('@upstash/ratelimit');
const  {Redis} = require('@upstash/redis');

const dotenv = require('dotenv');

dotenv.config();

const ratelimit = new Ratelimit({
    redis : Redis.fromEnv(),
    limiter : Ratelimit.slidingWindow(15 , "20 s")
});

module.exports = {ratelimit};