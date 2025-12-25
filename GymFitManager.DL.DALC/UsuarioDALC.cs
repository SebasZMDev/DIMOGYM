using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using GymFitManager.BL.BE;
using GymFitManager.PL.WEB.Controllers.Utils;

namespace GymFitManager.DL.DALC
{
    public class UsuarioDALC
    {
        public UsuarioLoginDTO ValidarAcceso(string correo, string claveIngresada)
        {
            UsuarioLoginDTO usuarioEncontrado = null;

            using (SqlConnection con = ConexionDB.ObtenerConexionDB())
            using (SqlCommand cmd = new SqlCommand("Seguridad.SP_ACCESO_LOGIN", con))
            {
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Correo", correo);

                con.Open();
                using (SqlDataReader dr = cmd.ExecuteReader())
                {
                    if (dr.Read())
                    {
                        usuarioEncontrado = new UsuarioLoginDTO
                        {
                            IdUsuario = Convert.ToInt32(dr["idUsuario"]),
                            Correo = dr["correo"].ToString(),
                            Clave = dr["clave"].ToString(), 
                            Salt = dr["salt"].ToString(),  
                            EstadoUsuario = Convert.ToBoolean(dr["estadoUsuario"]),
                            NombreRol = dr["nombreRol"].ToString(),
                            NombreCompleto = dr["NombreCompleto"].ToString()
                        };
                    }
                }
            }

            if (usuarioEncontrado == null) return null;

            if (!usuarioEncontrado.EstadoUsuario) throw new Exception("Su cuenta se encuentra inactiva.");

            string hashCalculado = Utilidad.ComputeHash(claveIngresada, usuarioEncontrado.Salt);

            if (hashCalculado == usuarioEncontrado.Clave)
            {
                return usuarioEncontrado;
            }
            else
            {
                return null; 
            }
        }
    }
}
