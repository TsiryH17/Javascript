const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Connexion MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gestioncert'
});

db.connect(err => {
    if (err) throw err;
    console.log('✅ Connecté à la base de données MySQL.');
});






// API: Lister les étudiants 
app.get('/etudiants', (req, res) => {
    db.query('SELECT * FROM etudiant', (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// API: Ajouter un étudiant 
app.post('/etudiants', (req, res) => {
    const { numetu, nometu, prenometu, datenaiss, sexe, numparc } = req.body;
    const sql = 'INSERT INTO etudiant (numetu, nometu, prenometu, datenaiss, sexe, numparc) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [numetu, nometu, prenometu, datenaiss, sexe, numparc], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send('Étudiant ajouté');
    });
});

// API: Modifier un étudiant 
app.put('/etudiants/:numetu', (req, res) => {
    const { nometu, prenometu, datenaiss, sexe, numparc } = req.body;
    const { numetu } = req.params;
    const sql = 'UPDATE etudiant SET nometu = ?, prenometu = ?, datenaiss = ?, sexe = ?, numparc = ? WHERE numetu = ?';
    db.query(sql, [nometu, prenometu, datenaiss, sexe, numparc, numetu], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send('Étudiant modifié');
    });
});

// API: Supprimer un étudiant 
app.delete('/etudiants/:numetu', (req, res) => {
    const { numetu } = req.params;
    db.query('DELETE FROM etudiant WHERE numetu = ?', [numetu], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send('Étudiant supprimé');
    });
});

// API: Lister les modules
app.get('/modules', (req, res) => {
        db.query('SELECT * FROM module', (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        });
    });
    
    // API: Ajouter un module
    app.post('/modules', (req, res) => {
        const { nummod, nommod } = req.body;
        db.query('INSERT INTO module (nummod, nommod) VALUES (?, ?)', [nummod, nommod], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Module ajouté');
        });
    });
    
    // API: Modifier un module
    app.put('/modules/:nummod', (req, res) => {
        const { nommod } = req.body;
        const { nummod } = req.params;
        db.query('UPDATE module SET nommod = ? WHERE nummod = ?', [nommod, nummod], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Module modifié');
        });
    });
    
    // API: Supprimer un module
    app.delete('/modules/:nummod', (req, res) => {
        const { nummod } = req.params;
        db.query('DELETE FROM module WHERE nummod = ?', [nummod], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Module supprimé');
        });
    });

    //Liste de liaison contient
app.get('/contients', (req, res) => {
        db.query('SELECT * FROM contient', (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        });
    });
    
    //Ajout contient
    app.post('/contients', (req, res) => {
        const { nummod, numparc } = req.body;
        db.query('INSERT INTO contient (nummod, numparc) VALUES (?, ?)', [nummod, numparc], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Contient ajouté');
        });
    });

    // API: Supprimer une liaison contient
app.delete('/contients/:nummod/:numparc', (req, res) => {
    const { nummod, numparc } = req.params;
    db.query(
        'DELETE FROM contient WHERE nummod = ? AND numparc = ?',
        [nummod, numparc],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Liaison contient supprimée');
        }
    );
});

//GET Lister parcours
app.get('/parcours', (req, res) => {
        db.query('SELECT * FROM parcours', (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        });
    });
    
    // POST: Ajouter un parcours
    app.post('/parcours', (req, res) => {
        const { numparc, typeparc, datedebut, droit, ecolage, drex, nbmod } = req.body;
        db.query('INSERT INTO parcours (numparc,  typeparc, datedebut, droit, ecolage, drex, nbmod ) VALUES (?, ?, ?, ?, ?, ?, ?)', [numparc, typeparc, datedebut, droit, ecolage, drex, nbmod], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Parcours ajouté');
        });
    });
    
    // API: Modifier un parcours
    app.put('/parcours/:numparc', (req, res) => {
        const { typeparc, datedebut, droit, ecolage, drex, nbmod } = req.body;
        const { numparc } = req.params;
        db.query('UPDATE parcours SET typeparc = ?, datedebut = ?, droit = ?, ecolage = ?, drex = ?, nbmod = ? WHERE numparc = ?', [typeparc, datedebut, droit, ecolage, drex, nbmod, numparc], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Parcours modifié');
        });
    });
    
    // API: Supprimer un parcours
    app.delete('/parcours/:numparc', (req, res) => {
        const { numparc } = req.params;
        db.query('DELETE FROM parcours WHERE numparc = ?', [numparc], (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Parcours supprimé');
        });
    });

    //Liste Note
    app.get('/notes', (req, res) => {
        db.query('SELECT * FROM note', (err, result) => {
          if (err) return res.status(500).send(err);
          res.json(result);
        });
      });

      //Ajout note
      app.post('/notes', (req, res) => {
        const { numnote, qualification, nummod, numetu } = req.body;
        db.query(
          'INSERT INTO note (numnote, qualification, nummod, numetu) VALUES (?, ?, ?, ?)',
          [numnote, qualification, nummod, numetu],
          (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Note ajoutée');
          }
        );
      });

      //Modif Note
      app.put('/notes/:numnote', (req, res) => {
        const { qualification, nummod, numetu } = req.body;
        const { numnote } = req.params;
        db.query(
          'UPDATE note SET qualification = ?, nummod = ?, numetu = ? WHERE numnote = ?',
          [qualification, nummod, numetu, numnote],
          (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Note modifiée');
          }
        );
      });

      //Supp Note
      app.delete('/notes/:numnote', (req, res) => {
        const { numnote } = req.params;
        db.query(
          'DELETE FROM note WHERE numnote = ?',
          [numnote],
          (err, result) => {
            if (err) return res.status(500).send(err);
            res.send('Note supprimée');
          }
        );
      });
      

app.listen(port, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${port}`);
});