using GymFitManager.BL.BE;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.DL.DALC
{
    public class SocioDALC
    {

        public int RegistarSocio(RegistroCompletoDTO dto)
        {
            int idGenerado = 0;

            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (var cmd = new SqlCommand("Negocio.SP_REGISTRAR_SOCIO", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@Nombre", dto.Nombre);
                    cmd.Parameters.AddWithValue("@Apellido", dto.Apellido);
                    cmd.Parameters.AddWithValue("@DNI", dto.DNI);
                    cmd.Parameters.AddWithValue("@Celular", dto.Celular);
                    cmd.Parameters.AddWithValue("@Telefono", (object?)dto.Telefono ?? DBNull.Value);
                    cmd.Parameters.AddWithValue("@Correo", dto.Email);
                    cmd.Parameters.AddWithValue("@IdSexo", dto.IdSexo);
                    cmd.Parameters.AddWithValue("@fechaNacimiento", dto.FechaNacimiento);

                    cmd.Parameters.AddWithValue("@ClaveHash", dto.ClaveHash);
                    cmd.Parameters.AddWithValue("@Salt", dto.Salt);

                    cmd.Parameters.AddWithValue("@IdMembresia", dto.IdMembresia);
                    cmd.Parameters.AddWithValue("@Monto", dto.Monto);


                    cmd.Parameters.AddWithValue("@MetodoPago", dto.MetodoPago);
                    cmd.Parameters.AddWithValue("@Comprobante", dto.Comprobante);

                    SqlParameter output = new SqlParameter("@NuevoIdSocio", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    cmd.Parameters.Add(output);

                    con.Open();
                    cmd.ExecuteNonQuery();

                    if (output.Value != DBNull.Value)
                    {
                        idGenerado = Convert.ToInt32(output.Value);
                    }

                    return idGenerado;
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error al insertar socio → " + ex.Message);
            }
        }

        public int Insertar(SocioBE socio)
        {
            int idGenerado = 0;
            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (SqlCommand cmd = new SqlCommand("USP_Insertar_Socio", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@Nombre", socio.Nombre);
                    cmd.Parameters.AddWithValue("@Apellido", socio.Apellido);
                    cmd.Parameters.AddWithValue("@DNI", socio.DNI);
                    cmd.Parameters.AddWithValue("@Telefono", socio.Telefono);
                    cmd.Parameters.AddWithValue("@Email", socio.Email);
                    cmd.Parameters.AddWithValue("@IdMembresia", socio.IdMembresia);

                    SqlParameter output = new SqlParameter("@IdSocio", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    cmd.Parameters.Add(output);

                    con.Open();
                    cmd.ExecuteNonQuery();

                    idGenerado = (int)output.Value;
                }
            }
            catch (Exception ex) 
            {
                throw new Exception("Error al insertar el socio" + ex.Message);
            }
            return idGenerado;
        }

        public List<SocioBE> Listar()
        {
            List<SocioBE> lista = new List<SocioBE>();
            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (SqlCommand cmd = new SqlCommand("Negocio.SP_Listar_Socios", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    con.Open();

                    using (SqlDataReader dr = cmd.ExecuteReader())
                    {
                        while (dr.Read())
                        {
                            lista.Add(new SocioBE
                            {
                                IdSocio = Convert.ToInt32(dr["IdSocio"]),
                                Nombre = dr["Nombre"].ToString(),
                                Apellido = dr["Apellido"].ToString(),
                                DNI = dr["DNI"].ToString(),

                                Celular = dr["Celular"] != DBNull.Value ? dr["Celular"].ToString() : "",
                                Telefono = dr["Telefono"] != DBNull.Value ? dr["Telefono"].ToString() : "",
                                Email = dr["Email"] != DBNull.Value ? dr["Email"].ToString() : "",

                                FechaNacimiento = Convert.ToDateTime(dr["FechaNacimiento"]),

                                IdMembresia = Convert.ToInt32(dr["IdMembresia"]),
                                NombreMembresia = dr["Membresia"].ToString(), 

                                Activo = Convert.ToBoolean(dr["Activo"])
                            });
                        }
                    }
                }
            }
            catch (Exception ex) {
                throw new Exception("Error al listar socios: "+ex.Message);
            }
            return lista;
        }

        public SocioBE Obtener(int idSocio)
        {
            SocioBE socio = null;
            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (SqlCommand cmd = new SqlCommand("USP_Obtener_Socio", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdSocio", idSocio);

                    con.Open();
                    using (SqlDataReader dr = cmd.ExecuteReader())
                    {
                        if (dr.Read())
                        {
                            socio = new SocioBE
                            {
                                IdSocio = dr.GetInt32(0),
                                Nombre = dr.GetString(1),
                                Apellido = dr.GetString(2),
                                DNI = dr.GetString(3),
                                Telefono = dr.IsDBNull(4) ? "" : dr.GetString(4),
                                Email = dr.IsDBNull(5) ? "" : dr.GetString(5),
                                IdMembresia = dr.GetInt32(6),
                                FechaRegistro = dr.GetDateTime(7),
                                Activo = dr.GetBoolean(8)
                            };
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error al obtener al socio: "+ex.Message);
            }

            return socio;
        }

        public bool Actualizar(SocioBE socio)
        {
            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (SqlCommand cmd = new SqlCommand("USP_Actualizar_Socio", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@IdSocio", socio.IdSocio);
                    cmd.Parameters.AddWithValue("@Nombre", socio.Nombre);
                    cmd.Parameters.AddWithValue("@Apellido", socio.Apellido);
                    cmd.Parameters.AddWithValue("@DNI", socio.DNI);
                    cmd.Parameters.AddWithValue("@Telefono", socio.Telefono);
                    cmd.Parameters.AddWithValue("@Email", socio.Email);
                    cmd.Parameters.AddWithValue("@IdMembresia", socio.IdMembresia);

                    con.Open();
                    return cmd.ExecuteNonQuery() > 0;
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error al actualizar el socio: " + ex.Message);
            }
        }

        public bool Eliminar(int idSocio)
        {
            try
            {
                using (SqlConnection con = ConexionDB.ObtenerConexionDB())
                using (SqlCommand cmd = new SqlCommand("USP_Eliminar_Socio", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdSocio", idSocio);

                    con.Open();
                    return cmd.ExecuteNonQuery() > 0;
                }
            }
            catch(Exception ex)
            {
                throw new Exception("Error al eliminar el socio: "+ex.Message);
            }
            
        }

    }
}
