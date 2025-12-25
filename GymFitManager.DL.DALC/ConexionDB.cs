using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.DL.DALC
{
    public class ConexionDB
    {
        private static String cadenaBDGym;

        static ConexionDB()
        {
            var cud = Directory.GetCurrentDirectory();
            var builder = new ConfigurationBuilder().SetBasePath(AppContext.BaseDirectory)
                                    .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true);
            IConfiguration configuration = builder.Build();
            cadenaBDGym = configuration.GetConnectionString("GymFitManagerDB");
        }

        public static SqlConnection ObtenerConexionDB()
        {
           return new SqlConnection(cadenaBDGym); 
        }


    }
}
