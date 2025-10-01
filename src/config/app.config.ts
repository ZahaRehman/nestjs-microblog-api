export const appConfig = ()=>{
    return {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development',
         db: {
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 5432,
            username: process.env.DB_USERNAME || 'postgres',
            password: process.env.DB_PASSWORD || 'admin',
            database: process.env.DB_DATABASE || 'nestjs',
        }
    }
}