# Rapport de contrôle — CIS-DF (296 questions)

Règle appliquée : **marqueur rouge** (prioritaire) > **marqueur noir** > **réponse imprimée**.

- Réponse imprimée : 106 questions
- Marqueur noir : 154 questions
- Marqueur rouge : 23 questions
- Drag & Drop (images, auto-évaluation) : 13 questions

## Méthode de vérification

1. Texte extrait directement du PDF (couche texte), sans aucune modification. Contrôle : 100 % des lignes d'énoncé et d'options retrouvées mot pour mot dans le PDF.
2. Marqueurs : ce sont des formes vectorielles de couleur exacte (noir 0,0,0 / rouge 0.77,0.13,0.12), rattachées à l'option sur la même ligne.
3. Contrôle visuel de chaque question à choix (283) sur des captures du PDF annotées avec la détection.
4. Contre-vérification indépendante par une 2e méthode de rattachement + recherche de rouge au niveau des pixels : aucun écart, aucun rouge non expliqué.
5. Règle recalculée sur les données finales de l'app : 0 écart.

## Cas particuliers

- **Q46** : question à réponse unique dans le PDF, mais deux marqueurs noirs (B et D). La règle donne **BD** ; l'app demande donc 2 réponses.
- **Q59** : un point rouge minuscule (2 pt), isolé loin de toute option, ignoré (pas un marqueur).
- **Q166** : un point rouge minuscule dans le mot « associated » de l'énoncé, ignoré.
- Quelques fragments noirs minuscules collés à un marqueur existant (Q10, Q64, Q86) ou isolés (Q4, Q29, Q81), sans effet sur la réponse.
- **Q201 et Q238** : le tableau est absent du PDF (image cassée). L'app affiche le tableau des questions Q63 et Q39, qui ont le même énoncé, en le signalant clairement.
- **Q167** (Drag & Drop) : l'image de réponse est absente du PDF ; seule la correction noire tracée sur la question fait foi.
- **Drag & Drop** (2, 50, 55, 71, 87, 88, 101, 102, 128, 167, 173, 174, 175) : les traits manuscrits ne sont pas convertis en texte pour éviter toute interprétation ; l'app montre les images exactes du PDF avec la légende des couleurs.

## Points suspects signalés dans l'app

65 questions portent un avertissement (filtre « ⚠️ Suspectes » dans le corrigé). La règle rouge > noir > imprimée reste appliquée partout ; ces notes servent seulement à prévenir.

### Correction douteuse (vérifiée dans la doc ServiceNow)

- **Q1** — Correction douteuse. D'après la doc, une technology management offering (TSO) synchronise Support group, Change group et Managed by group vers les CI. « Owned by Group » (noir et imprimé) n'en fait pas partie : selon la doc, ce serait Managed by Group + Support Group (B + C). Q249 donne Managed by Group. ([doc](https://www.servicenow.com/docs/r/8K~WUyyBmjUR0pLPxM8yeA/v9uQaisTAQbkVMwOmqQwHg))
- **Q19** — Correction douteuse. D'après la doc, un CMDB group se remplit en ajoutant des CI manuellement, avec des saved queries (CMDB Query Builder) ou des encoded queries. « Tag-based » (rouge) et « Scripted » (imprimé) ne sont pas cités. La version Q275 (Encoded + Saved) correspond à la doc. ([doc](https://docs.servicenow.com/bundle/tokyo-servicenow-platform/page/product/configuration-management/concept/cmdb-groups.html))
- **Q42** — Correction douteuse. D'après la doc et la communauté ServiceNow, les types de règles dynamiques sont First/Most/Last Reported, Largest Value et Smallest Value. « Last Updated » (rouge) n'existe pas ; la réponse imprimée B + D (Smallest Value + Most Reported) et la version Q239 correspondent à la doc. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/r_ReconciliationRulesPrinciples.html))
- **Q61** — Correction douteuse. La doc ServiceNow indique d'appeler l'API CMDBTransformUtil dans le script onBefore du transform map pour passer par l'IRE (réponse D imprimée, et réponse de Q211). Le marqueur noir « coalesce » contredit la doc. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/identification-import-sets.html))
- **Q75** — Correction douteuse. Le scorecard Compliance s'appuie sur un audit (Desired State) défini par un Certification Filter et un Certification Template : c'est la réponse C imprimée, et celle de Q242. Le rouge « Certification Policies, Data Filters, Scheduled Jobs » ne correspond pas à la doc. ([doc](https://www.servicenow.com/docs/r/Ir~NPf1dr8MGFXQE6QlBoQ/bVH0yPJbceBBw5KsMB8r9w))
- **Q171** — À vérifier. Selon la doc, les business services et business service offerings (domaine Sell/Consume) sont modélisés à l'étape Run, pas Walk. La réponse retenue (Walk, imprimée et noir) est donc discutable. ([doc](https://www.servicenow.com/docs/r/xanadu/servicenow-platform/common-service-data-model-csdm/csdm-implementation-stages.html))
- **Q177** — Correction douteuse. L'étape Crawl porte sur les business applications et les application services : les parties prenantes logiques sont Application Owner et Application Service Owner (réponse B imprimée). Le noir A (Business Service Manager, Technology Service Owner) correspond plutôt aux étapes Walk/Run. ([doc](https://www.servicenow.com/docs/r/xanadu/servicenow-platform/common-service-data-model-csdm/csdm-implementation-stages.html))
- **Q179** — Walk correspond à la doc (technical service offerings à l'étape Walk). Attention, la question Q186 (même sujet) a été corrigée en « Run » par un marqueur rouge. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/common-service-data-model-csdm/csdm-implement-walk-stage.html))
- **Q186** — Correction douteuse. D'après la doc, les technology management offerings (technical service offerings) sont traitées à l'étape Walk. Le rouge dit « Run » ; Q179 (noir) et Q226 disent Walk. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/common-service-data-model-csdm/csdm-implement-walk-stage.html))
- **Q211** — Cette réponse (CMDBTransformUtil) est conforme à la doc ServiceNow ; la version Q61 a été corrigée en « coalesce » par un marqueur noir, ce qui contredit la doc. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/identification-import-sets.html))
- **Q226** — Cette réponse (Walk) correspond à la doc. La version Q186 a été corrigée en rouge vers « Run ». ([doc](https://www.servicenow.com/docs/r/servicenow-platform/common-service-data-model-csdm/csdm-implement-walk-stage.html))
- **Q239** — Cette réponse (Most Reported + Smallest Value) correspond à la doc. La version Q42 a été corrigée en rouge vers « Last Updated », qui n'existe pas. ([doc](https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/r_ReconciliationRulesPrinciples.html))
- **Q242** — Cette réponse (Certification Filter, Template, Audit) correspond à la doc. La version Q75 a été corrigée en rouge vers « Certification Policies… », ce qui semble faux. ([doc](https://www.servicenow.com/docs/r/Ir~NPf1dr8MGFXQE6QlBoQ/bVH0yPJbceBBw5KsMB8r9w))
- **Q249** — La doc confirme que Managed by Group est synchronisé par la TSO (avec Support group et Change group). La version Q1 retient Support + Owned by. ([doc](https://www.servicenow.com/docs/r/8K~WUyyBmjUR0pLPxM8yeA/v9uQaisTAQbkVMwOmqQwHg))
- **Q275** — Cette réponse (Encoded + Saved queries) correspond à la doc ServiceNow. La version Q19 donne autre chose (rouge : Tag-based + Encoded). ([doc](https://docs.servicenow.com/bundle/tokyo-servicenow-platform/page/product/configuration-management/concept/cmdb-groups.html))

### Marqueurs inhabituels

- **Q2** — Une coche ✓ est tracée à gauche de l'image de la question. Son sens n'est pas clair (validation de la réponse imprimée ?).
- **Q4** — Un point noir minuscule isolé au-dessus des options, ignoré.
- **Q10** — Un petit fragment noir collé au marqueur principal ; sans effet sur la réponse.
- **Q29** — Un point noir minuscule isolé, ignoré (le marqueur noir sur A est bien présent).
- **Q32** — Rouge et noir différents : noir sur B seulement, rouge sur A et B. Le rouge (A + B) est retenu. La version Q206 (sans marqueur) retient sn_cmdb_admin + personalize_dictionary.
- **Q46** — Question à réponse unique dans le PDF, mais deux marqueurs noirs (B et D). La règle donne B + D, donc l'app attend 2 réponses. Note : la version Q65/Q207 (« Choose two ») retient Discovery + Service Mapping.
- **Q54** — Marqueurs contradictoires : le noir avait changé la réponse (B), puis le rouge est revenu à la réponse imprimée (D). Probablement un désaccord entre correcteurs.
- **Q59** — Un point rouge minuscule (2 pt) est isolé à droite, loin de toute option. Ignoré : ce n'est pas un marqueur.
- **Q60** — Marqueurs contradictoires : le noir avait changé la réponse (A), puis le rouge est revenu à la réponse imprimée (B). Probablement un désaccord entre correcteurs.
- **Q64** — Un petit fragment noir collé au marqueur principal ; sans effet sur la réponse.
- **Q81** — Un tout petit point noir (2 pt) apparaît près de l'option C (la réponse imprimée), en plus des marqueurs sur A. Considéré comme une poussière ; le rouge sur A est retenu.
- **Q86** — Un petit fragment noir collé au marqueur principal ; sans effet sur la réponse.
- **Q104** — Marqueurs contradictoires : le noir avait changé la réponse (CD), puis le rouge est revenu à la réponse imprimée (AD). Probablement un désaccord entre correcteurs.
- **Q166** — Un point rouge minuscule se trouve dans le mot « associated » de l'énoncé. Ignoré : ce n'est pas un marqueur.
- **Q184** — Rouge et noir différents : noir sur B seulement, rouge sur B et D. Le rouge (B + D) est retenu. La version Q213 retient Enterprise Architect + Business Relationship Manager.

### Défauts du PDF

- **Q1** — Cette question existe aussi en Q249, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q5** — Faute reprise telle quelle du PDF : « filed » au lieu de « field ».
- **Q14** — Cette question existe aussi en Q286, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q45** — Faute reprise telle quelle du PDF : « CMBD » au lieu de « CMDB ».
- **Q50** — Défaut de l'image d'origine : la case « Automated agentless solution running » apparaît en double, superposée. Cette question a à la fois des traits rouges et noirs.
- **Q69** — Faute reprise telle quelle du PDF : « belter » au lieu de « better ».
- **Q78** — Faute reprise telle quelle du PDF : « CSDB » au lieu de « CSDM ».
- **Q79** — Faute reprise telle quelle du PDF : « State CIs » est probablement « Stale CIs ».
- **Q92** — Faute reprise telle quelle du PDF : « police » au lieu de « policy ».
- **Q119** — Faute reprise telle quelle du PDF : « stale » au lieu de « state ».
- **Q125** — Faute reprise telle quelle du PDF : « filler » au lieu de « filter ».
- **Q126** — Faute reprise telle quelle du PDF : « lab » au lieu de « tab ».
- **Q126** — Cette question existe aussi en Q197, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q134** — Faute reprise telle quelle du PDF : « Business critically » est probablement « Business criticality ».
- **Q139** — Cette question existe aussi en Q281, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q142** — Cette question existe aussi en Q285, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q144** — Cette question existe aussi en Q292, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q148** — Cette question existe aussi en Q217, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q162** — Faute reprise telle quelle du PDF : « Streaming » est probablement « Streamlining ».
- **Q167** — L'image de réponse est absente du PDF. Seuls les traits noirs sur la question font foi.
- **Q188** — Cette question existe aussi en Q200, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q197** — Cette question existe aussi en Q126, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q200** — Cette question existe aussi en Q188, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q201** — Le tableau de données est absent du PDF (icône d'image cassée). Le tableau affiché est celui de Q63, même énoncé.
- **Q217** — Cette question existe aussi en Q148, en version à une seule réponse : le format réel à l'examen n'est pas certain.
- **Q238** — Le tableau de données est absent du PDF (icône d'image cassée). Le tableau affiché est celui de Q39, même énoncé.
- **Q249** — Cette question existe aussi en Q1, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q281** — Cette question existe aussi en Q139, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q285** — Cette question existe aussi en Q142, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q286** — Cette question existe aussi en Q14, en version « Choose two » : le format réel à l'examen n'est pas certain.
- **Q292** — Cette question existe aussi en Q144, en version « Choose two » : le format réel à l'examen n'est pas certain.

## Doublons dont la réponse retenue diffère

Le PDF contient 89 paires de questions identiques (options parfois dans un autre ordre). Pour 16 d'entre elles, la réponse retenue n'est pas la même, car les marqueurs corrigent souvent une seule des deux versions. Chaque question garde sa propre réponse (règle appliquée question par question). L'app le signale sur ces questions.

| Paire | Version 1 | Version 2 |
|---|---|---|
| Q1 / Q249 | Q1 (noir) : Support Group + Owned by Group | Q249 (base) : Managed by Group |
| Q14 / Q286 | Q14 (noir) : CI Identifiers module + CI Class Manager | Q286 (base) : CI Class Manager |
| Q19 / Q275 | Q19 (rouge) : Tag-based queries + Encoded queries | Q275 (base) : Encoded queries + Saved queries |
| Q32 / Q206 | Q32 (rouge) : personalize_dictionary + sn_csdm_admin | Q206 (base) : sn_cmdb_admin + personalize_dictionary |
| Q42 / Q239 | Q42 (rouge) : Last Updated + Most Reported | Q239 (base) : Most Reported + Smallest Value |
| Q61 / Q211 | Q61 (noir) : Set the coalesce on two mappings within the transform map | Q211 (base) : Use the CMDBTransformUtil API in the transform script |
| Q69 / Q212 | Q69 (noir) : CMDB Workspace | Q212 (base) : Service Graph Connector Workspace |
| Q75 / Q242 | Q75 (rouge) : Certification Policies, Data Filters, Scheduled Jobs | Q242 (base) : Certification Filter, Certification Template, Audit |
| Q95 / Q256 | Q95 (noir) : Offers remediation options to address and improve poorly performing metrics + Offers remediation templates to improve poorly performing metrics | Q256 (base) : Offers insight into the downstream impacts of poorly performing metrics + Offers remediation options to address and improve poorly performing metrics |
| Q126 / Q197 | Q126 (noir) : Most Related Items + Oldest Created | Q197 (base) : Most Related Items |
| Q142 / Q285 | Q142 (noir) : Number of levels displayed on a map can be modified + Map nodes can be filtered based on user preferences | Q285 (base) : Map nodes can be filtered based on user preferences |
| Q144 / Q292 | Q144 (noir) : Execute ServiceNow Discovery + Remediate duplicate CI records | Q292 (base) : Remediate duplicate CI records |
| Q181 / Q227 | Q181 (base) : ServiceNow Platform would be an Architecture type of Platform Host. Incident and Change would be Platform Applications and have a reference to ServiceNow Platform. | Q227 (base) : ServiceNow Platform would be an Architecture type of Platform Host. Incident and Change would be Platform Applications. Then a Depends On relationship would be created between ServiceNow Platform and Incident and Change. |
| Q184 / Q213 | Q184 (rouge) : Enterprise Architect + Application Owner | Q213 (base) : Enterprise Architect + Business Relationship Manager |
| Q186 / Q226 | Q186 (rouge) : Run | Q226 (base) : Walk |
| Q188 / Q200 | Q188 (base) : Business Applications that have their relationships to Information Objects + Business Applications that have relationships to Application Services | Q200 (base) : Business Applications that have relationships to Application Services |

## Tableau complet

| Q | Imprimée | Noir | Rouge | **Retenue** | Source |
|---|---|---|---|---|---|
| 1 | CD | CD | — | **CD** | noir |
| 2 | image | — | — | **voir images** | Drag & Drop (noir) |
| 3 | D | D | — | **D** | noir |
| 4 | D | D | — | **D** | noir |
| 5 | A | A | — | **A** | noir |
| 6 | AC | AC | — | **AC** | noir |
| 7 | C | C | — | **C** | noir |
| 8 | C | D | D | **D** ⚠️ | rouge |
| 9 | C | C | — | **C** | noir |
| 10 | CD | CD | — | **CD** | noir |
| 11 | D | D | — | **D** | noir |
| 12 | BC | BC | — | **BC** | noir |
| 13 | A | A | — | **A** | noir |
| 14 | AD | AD | — | **AD** | noir |
| 15 | A | — | A | **A** | rouge |
| 16 | A | A | — | **A** | noir |
| 17 | A | A | — | **A** | noir |
| 18 | A | A | — | **A** | noir |
| 19 | BC | AD | AD | **AD** ⚠️ | rouge |
| 20 | A | A | — | **A** | noir |
| 21 | AC | AC | — | **AC** | noir |
| 22 | C | C | — | **C** | noir |
| 23 | A | A | — | **A** | noir |
| 24 | A | A | — | **A** | noir |
| 25 | C | C | — | **C** | noir |
| 26 | C | C | — | **C** | noir |
| 27 | B | B | — | **B** | noir |
| 28 | A | A | — | **A** | noir |
| 29 | A | A | — | **A** | noir |
| 30 | B | B | — | **B** | noir |
| 31 | B | B | — | **B** | noir |
| 32 | BC | B | AB | **AB** ⚠️ | rouge |
| 33 | C | — | — | **C** | base |
| 34 | A | A | — | **A** | noir |
| 35 | BD | BD | — | **BD** | noir |
| 36 | A | A | — | **A** | noir |
| 37 | A | A | — | **A** | noir |
| 38 | D | D | — | **D** | noir |
| 39 | B | — | — | **B** | base |
| 40 | A | A | — | **A** | noir |
| 41 | A | A | — | **A** | noir |
| 42 | BD | — | AD | **AD** ⚠️ | rouge |
| 43 | B | B | — | **B** | noir |
| 44 | A | A | — | **A** | noir |
| 45 | C | C | — | **C** | noir |
| 46 | D | BD | — | **BD** ⚠️ | noir |
| 47 | A | A | — | **A** | noir |
| 48 | BD | BD | — | **BD** | noir |
| 49 | C | C | — | **C** | noir |
| 50 | image | — | — | **voir images** | Drag & Drop (rouge+noir) |
| 51 | A | A | — | **A** | noir |
| 52 | CD | BD | — | **BD** ⚠️ | noir |
| 53 | A | A | — | **A** | noir |
| 54 | D | B | D | **D** | rouge |
| 55 | image | — | — | **voir images** | Drag & Drop (rouge) |
| 56 | A | A | — | **A** | noir |
| 57 | B | B | — | **B** | noir |
| 58 | AB | AB | — | **AB** | noir |
| 59 | B | B | — | **B** | noir |
| 60 | B | A | B | **B** | rouge |
| 61 | D | A | — | **A** ⚠️ | noir |
| 62 | BD | BD | — | **BD** | noir |
| 63 | B | B | — | **B** | noir |
| 64 | C | C | — | **C** | noir |
| 65 | CD | CD | — | **CD** | noir |
| 66 | B | B | — | **B** | noir |
| 67 | C | C | — | **C** | noir |
| 68 | C | C | — | **C** | noir |
| 69 | B | B | — | **B** | noir |
| 70 | A | A | — | **A** | noir |
| 71 | image | — | — | **voir images** | Drag & Drop (noir) |
| 72 | B | C | — | **C** ⚠️ | noir |
| 73 | C | C | — | **C** | noir |
| 74 | B | B | — | **B** | noir |
| 75 | C | — | A | **A** ⚠️ | rouge |
| 76 | C | C | — | **C** | noir |
| 77 | C | C | — | **C** | noir |
| 78 | A | A | — | **A** | noir |
| 79 | AC | — | BC | **BC** ⚠️ | rouge |
| 80 | C | C | — | **C** | noir |
| 81 | C | A | A | **A** ⚠️ | rouge |
| 82 | B | B | — | **B** | noir |
| 83 | C | C | — | **C** | noir |
| 84 | C | C | — | **C** | noir |
| 85 | C | A | A | **A** ⚠️ | rouge |
| 86 | B | B | — | **B** | noir |
| 87 | image | — | — | **voir images** | Drag & Drop (noir) |
| 88 | image | — | — | **voir images** | Drag & Drop (noir) |
| 89 | D | D | — | **D** | noir |
| 90 | C | C | — | **C** | noir |
| 91 | A | A | — | **A** | noir |
| 92 | C | A | A | **A** ⚠️ | rouge |
| 93 | B | B | — | **B** | noir |
| 94 | CD | CD | — | **CD** | noir |
| 95 | BC | CD | — | **CD** ⚠️ | noir |
| 96 | C | — | C | **C** | rouge |
| 97 | D | D | — | **D** | noir |
| 98 | A | A | — | **A** | noir |
| 99 | C | C | — | **C** | noir |
| 100 | A | A | — | **A** | noir |
| 101 | image | — | — | **voir images** | Drag & Drop (rouge) |
| 102 | image | — | — | **voir images** | Drag & Drop (noir) |
| 103 | BD | BD | — | **BD** | noir |
| 104 | AD | CD | AD | **AD** | rouge |
| 105 | BD | CD | — | **CD** ⚠️ | noir |
| 106 | C | C | — | **C** | noir |
| 107 | AC | AC | — | **AC** | noir |
| 108 | B | B | — | **B** | noir |
| 109 | D | D | — | **D** | noir |
| 110 | D | D | — | **D** | noir |
| 111 | B | B | — | **B** | noir |
| 112 | A | A | — | **A** | noir |
| 113 | C | C | — | **C** | noir |
| 114 | D | — | C | **C** ⚠️ | rouge |
| 115 | B | — | — | **B** | base |
| 116 | C | — | — | **C** | base |
| 117 | DE | — | AB | **AB** ⚠️ | rouge |
| 118 | C | C | — | **C** | noir |
| 119 | C | C | — | **C** | noir |
| 120 | B | B | — | **B** | noir |
| 121 | D | — | B | **B** ⚠️ | rouge |
| 122 | A | A | — | **A** | noir |
| 123 | BD | BD | — | **BD** | noir |
| 124 | D | D | — | **D** | noir |
| 125 | D | — | — | **D** | base |
| 126 | BD | BD | — | **BD** | noir |
| 127 | A | A | — | **A** | noir |
| 128 | image | — | — | **voir images** | Drag & Drop (noir) |
| 129 | D | D | — | **D** | noir |
| 130 | C | C | — | **C** | noir |
| 131 | C | C | — | **C** | noir |
| 132 | C | C | — | **C** | noir |
| 133 | C | C | — | **C** | noir |
| 134 | BC | AB | AB | **AB** ⚠️ | rouge |
| 135 | AB | AB | — | **AB** | noir |
| 136 | C | C | — | **C** | noir |
| 137 | BC | BC | — | **BC** | noir |
| 138 | D | D | — | **D** | noir |
| 139 | BD | BD | — | **BD** | noir |
| 140 | AD | AD | — | **AD** | noir |
| 141 | A | A | — | **A** | noir |
| 142 | AC | AC | — | **AC** | noir |
| 143 | C | C | — | **C** | noir |
| 144 | BC | BC | — | **BC** | noir |
| 145 | C | C | — | **C** | noir |
| 146 | B | B | — | **B** | noir |
| 147 | AC | AC | — | **AC** | noir |
| 148 | AC | AC | — | **AC** | noir |
| 149 | D | D | — | **D** | noir |
| 150 | C | C | — | **C** | noir |
| 151 | C | C | — | **C** | noir |
| 152 | AD | AD | — | **AD** | noir |
| 153 | B | D | D | **D** ⚠️ | rouge |
| 154 | B | B | — | **B** | noir |
| 155 | B | B | — | **B** | noir |
| 156 | A | A | — | **A** | noir |
| 157 | C | C | — | **C** | noir |
| 158 | B | B | — | **B** | noir |
| 159 | BC | BC | — | **BC** | noir |
| 160 | AB | AB | — | **AB** | noir |
| 161 | AC | CD | CD | **CD** ⚠️ | rouge |
| 162 | BC | BC | — | **BC** | noir |
| 163 | D | D | — | **D** | noir |
| 164 | BD | AB | AB | **AB** ⚠️ | rouge |
| 165 | B | B | — | **B** | noir |
| 166 | A | A | — | **A** | noir |
| 167 | image | — | — | **voir images** | Drag & Drop (noir) |
| 168 | C | C | — | **C** | noir |
| 169 | B | B | — | **B** | noir |
| 170 | C | C | — | **C** | noir |
| 171 | D | D | — | **D** | noir |
| 172 | B | B | — | **B** | noir |
| 173 | image | — | — | **voir images** | Drag & Drop (noir) |
| 174 | image | — | — | **voir images** | Drag & Drop (noir) |
| 175 | image | — | — | **voir images** | Drag & Drop (noir) |
| 176 | C | C | — | **C** | noir |
| 177 | B | A | — | **A** ⚠️ | noir |
| 178 | D | D | — | **D** | noir |
| 179 | B | C | — | **C** ⚠️ | noir |
| 180 | B | B | — | **B** | noir |
| 181 | B | — | — | **B** | base |
| 182 | C | C | — | **C** | noir |
| 183 | C | C | — | **C** | noir |
| 184 | BC | B | BD | **BD** ⚠️ | rouge |
| 185 | C | C | — | **C** | noir |
| 186 | A | — | A | **A** | rouge |
| 187 | C | C | — | **C** | noir |
| 188 | AB | — | — | **AB** | base |
| 189 | AB | AB | — | **AB** | noir |
| 190 | B | B | — | **B** | noir |
| 191 | BD | BD | — | **BD** | noir |
| 192 | CD | — | — | **CD** | base |
| 193 | BD | — | — | **BD** | base |
| 194 | AC | — | — | **AC** | base |
| 195 | B | — | — | **B** | base |
| 196 | B | — | — | **B** | base |
| 197 | B | — | — | **B** | base |
| 198 | D | — | — | **D** | base |
| 199 | A | — | — | **A** | base |
| 200 | A | — | — | **A** | base |
| 201 | B | — | — | **B** | base |
| 202 | A | — | — | **A** | base |
| 203 | B | — | — | **B** | base |
| 204 | D | D | — | **D** | noir |
| 205 | D | — | — | **D** | base |
| 206 | AB | — | — | **AB** | base |
| 207 | BD | — | — | **BD** | base |
| 208 | B | — | — | **B** | base |
| 209 | AC | — | — | **AC** | base |
| 210 | AD | — | — | **AD** | base |
| 211 | A | — | — | **A** | base |
| 212 | B | — | — | **B** | base |
| 213 | AB | — | — | **AB** | base |
| 214 | B | — | — | **B** | base |
| 215 | D | — | — | **D** | base |
| 216 | C | — | — | **C** | base |
| 217 | CD | — | — | **CD** | base |
| 218 | B | — | — | **B** | base |
| 219 | A | — | — | **A** | base |
| 220 | A | — | — | **A** | base |
| 221 | C | — | — | **C** | base |
| 222 | CE | — | — | **CE** | base |
| 223 | A | — | — | **A** | base |
| 224 | C | — | — | **C** | base |
| 225 | BD | — | — | **BD** | base |
| 226 | A | — | — | **A** | base |
| 227 | A | — | — | **A** | base |
| 228 | A | — | — | **A** | base |
| 229 | B | — | — | **B** | base |
| 230 | B | — | — | **B** | base |
| 231 | A | — | — | **A** | base |
| 232 | A | — | — | **A** | base |
| 233 | B | — | — | **B** | base |
| 234 | BC | BC | — | **BC** | noir |
| 235 | BD | — | — | **BD** | base |
| 236 | C | — | — | **C** | base |
| 237 | A | — | — | **A** | base |
| 238 | A | A | — | **A** | noir |
| 239 | AD | — | — | **AD** | base |
| 240 | D | — | — | **D** | base |
| 241 | B | — | — | **B** | base |
| 242 | C | — | — | **C** | base |
| 243 | A | — | — | **A** | base |
| 244 | D | — | — | **D** | base |
| 245 | B | — | — | **B** | base |
| 246 | AC | — | — | **AC** | base |
| 247 | C | — | — | **C** | base |
| 248 | C | C | — | **C** | noir |
| 249 | A | — | — | **A** | base |
| 250 | A | — | — | **A** | base |
| 251 | C | — | — | **C** | base |
| 252 | B | — | — | **B** | base |
| 253 | A | — | — | **A** | base |
| 254 | BC | — | — | **BC** | base |
| 255 | A | — | — | **A** | base |
| 256 | AB | — | — | **AB** | base |
| 257 | C | — | — | **C** | base |
| 258 | A | — | — | **A** | base |
| 259 | D | — | — | **D** | base |
| 260 | B | — | — | **B** | base |
| 261 | B | — | — | **B** | base |
| 262 | A | — | — | **A** | base |
| 263 | D | — | — | **D** | base |
| 264 | AC | — | — | **AC** | base |
| 265 | B | — | — | **B** | base |
| 266 | C | C | — | **C** | noir |
| 267 | B | — | — | **B** | base |
| 268 | A | — | — | **A** | base |
| 269 | B | — | — | **B** | base |
| 270 | C | — | — | **C** | base |
| 271 | C | — | — | **C** | base |
| 272 | B | — | — | **B** | base |
| 273 | B | — | — | **B** | base |
| 274 | B | — | — | **B** | base |
| 275 | AB | — | — | **AB** | base |
| 276 | B | — | — | **B** | base |
| 277 | C | — | — | **C** | base |
| 278 | C | — | — | **C** | base |
| 279 | B | — | — | **B** | base |
| 280 | D | — | — | **D** | base |
| 281 | D | — | — | **D** | base |
| 282 | D | — | — | **D** | base |
| 283 | C | — | — | **C** | base |
| 284 | B | — | — | **B** | base |
| 285 | D | — | — | **D** | base |
| 286 | C | — | — | **C** | base |
| 287 | B | — | — | **B** | base |
| 288 | A | — | — | **A** | base |
| 289 | B | — | — | **B** | base |
| 290 | A | — | — | **A** | base |
| 291 | BC | — | — | **BC** | base |
| 292 | C | — | — | **C** | base |
| 293 | A | A | — | **A** | noir |
| 294 | A | — | — | **A** | base |
| 295 | A | — | — | **A** | base |
| 296 | A | — | — | **A** | base |

⚠️ = la réponse retenue diffère de la réponse imprimée.