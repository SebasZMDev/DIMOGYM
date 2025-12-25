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
    public class UtilsDALC
    {
        public List<TipoDocumentoBE> ListarTiposDocumento()
        {
            var lista = new List<TipoDocumentoBE>();
            try
            {
                using (var connection = ConexionDB.ObtenerConexionDB())
                using (var cmd = new SqlCommand("Datos.SP_LISTAR_TIPO_DOCUMENTO", connection))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    connection.Open();
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            TipoDocumentoBE tipo = new TipoDocumentoBE
                            {
                                IdTipoDocumento = Convert.ToInt32(reader["IdTipoDocumento"]),
                                Nombre = reader["Nombre"].ToString()
                            };
                            lista.Add(tipo);
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error al listar tipos de documento → " + ex.Message);
            }
            return lista;
        }
        public List<SexoBE> ListarSexo()
        {
            var lista = new List<SexoBE>();
            try
            {
                using (var connection = ConexionDB.ObtenerConexionDB())
                using (var cmd = new SqlCommand("Datos.SP_LISTAR_SEXO", connection))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    connection.Open();
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            lista.Add(new SexoBE
                            {
                                IdSexo = Convert.ToInt32(reader["IdSexo"]),
                                Sexo = reader["Sexo"].ToString()
                            });
                        }
                    }
                }
            }
            catch (Exception ex) { throw new Exception("Error al listar sexo → " + ex.Message); }
            return lista;
        }
        public List<MetodoPagoBE> ListarMetodoPago()
        {
            var lista = new List<MetodoPagoBE>();
            try
            {
                using (var connection = ConexionDB.ObtenerConexionDB())
                using (var cmd = new SqlCommand("Datos.SP_LISTAR_METODOS_PAGO", connection))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    connection.Open();
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            lista.Add(new MetodoPagoBE
                            {
                                IdMetodoPago = Convert.ToInt32(reader["IdMetodoPago"]),
                                Nombre = reader["Nombre"].ToString()
                            });
                        }
                    }
                }
            }
            catch (Exception ex) { throw new Exception("Error al listar metodo pago → " + ex.Message); }
            return lista;
        }

        public List<MembresiaBE> ListarMembresias()
        {
            var lista = new List<MembresiaBE>();
            try
            {
                using (var connection = ConexionDB.ObtenerConexionDB())
                using (var cmd = new SqlCommand("Negocio.SP_LISTAR_MEMBRESIAS", connection))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    connection.Open();
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            lista.Add(new MembresiaBE
                            {
                                IdMembresia = Convert.ToInt32(reader["IdMembresia"]),
                                Nombre = reader["Nombre"].ToString(),
                                Precio = Convert.ToDecimal(reader["Precio"]),
                                DuracionDias = Convert.ToInt32(reader["DuracionDias"])
                            });
                        }
                    }
                }
            }
            catch (Exception ex) { throw new Exception("Error al listar membresias → " + ex.Message); }
            return lista;
        }



    }
}
