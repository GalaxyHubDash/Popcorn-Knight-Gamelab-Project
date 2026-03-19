

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["dc292536-e8db-49c9-ade7-ac6b96c211af","b4cc9930-5e36-42ab-8ddd-c0264f739a58","50c82ae9-d0f8-4790-af63-f5aa9588aada","0a29d230-3b41-4d5b-8fad-941f135bab0a","c164587b-9890-4883-bb4f-217ab9114daf","35afb012-3e74-4dc4-baa2-dce5863b3cb7","b9422940-48a3-4697-a282-48dd4a1c4d4f","96025cb5-2dab-4cf1-a2d8-59b10a27313d","aafc9ab4-fd1a-4e4f-9e1f-7ff981f1f2c3","76b1a804-8404-41fd-a3b4-1929f5e22dd7","ff80e8a6-f9ab-4a4b-9b01-580facc7fb6e","5329e14b-5d7e-4b97-8bbe-db7dc35b5646","a168ed28-7043-427c-a26e-eee85849c123","092d4509-ecfd-45eb-bed1-4542253c8ed6","ebddf5e6-0bfe-4268-80cf-cc1f06f1e7a4","edadadb0-4def-4b01-b9d2-74e3d27e1dc5","1dc67ec6-5ed0-4aee-8ab8-c2a6f4cddf4a","eb9192dd-e495-464a-ae71-1f1da0041074","46a87492-69f6-484c-9749-ad007780d3da","7642a60d-26ca-49b6-bbfa-d68f07b7f6df","4bc6785c-b85e-4ec0-86b6-162af8f88e66","ea9055ee-733d-42d1-a400-b0bdc3118068","8ee72428-64f5-4ded-b785-ca0fe8bfe6c1","c0490334-ca1b-46e8-9d00-28d95fcf1488","7c4bcf64-6483-45d5-bfc6-c3264a808e8f","e8f7d2c4-a691-4156-a3fd-6ca34c85fd4c","987c4c2f-7655-4fdc-8dae-f5d2d063275c","23c399db-9226-4dd8-83e4-86e94d401f02","7e6ef9cb-1fdf-42b3-883b-3fdea0ee1cd5","6049dbbe-00b4-48e3-9a58-1a0c9b4c72c0","76a2751c-0394-4e7e-86d4-2878dde1a5c7","7384bd26-0c09-4b67-8916-b15696f775fd","7b472a6a-5df2-40e4-9c2e-0cc5080ad8d1","a2f5cc91-baca-4b1e-9a98-055a52258dcf","62d05b6b-9a75-4066-a582-0f34948d0d18","6df92f8a-08b0-41bc-810f-57b5d9e18f0c","d74a10e2-8d47-4a1f-8e56-56ec921c14d1","f6c4aba8-5cbf-48dc-b7ec-5f034fa1f67f","1f6ffc95-1472-4d9d-bd4b-e7f5ee1c201c","71b71ec5-f5c4-431c-9dc4-3c07b41bb7fa","46dc0e79-ea65-4f83-84c3-2bdf3945401c"],"propsByKey":{"dc292536-e8db-49c9-ade7-ac6b96c211af":{"name":"knight","sourceUrl":"assets/v3/animations/cb54ddea-3501-4198-975f-18ac975b8f7f/dc292536-e8db-49c9-ade7-ac6b96c211af.png","frameSize":{"x":66,"y":72},"frameCount":1,"looping":true,"frameDelay":4,"version":"KxJnL5Lp7LvwKksOYLNEsT95TNgZAvZ.","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":66,"y":72},"rootRelativePath":"assets/v3/animations/cb54ddea-3501-4198-975f-18ac975b8f7f/dc292536-e8db-49c9-ade7-ac6b96c211af.png"},"b4cc9930-5e36-42ab-8ddd-c0264f739a58":{"name":"map","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":11,"looping":true,"frameDelay":12,"version":"wui6ipjNtl8jxequvM1p8MIyVO71DazR","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":1200,"y":1600},"rootRelativePath":"assets/b4cc9930-5e36-42ab-8ddd-c0264f739a58.png"},"50c82ae9-d0f8-4790-af63-f5aa9588aada":{"name":"sword_bronze_1","sourceUrl":"assets/api/v1/animation-library/gamelab/wh.XEmEfw_qY9LPxEN3ohjp6XV5NMx_6/category_tools/sword_bronze.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"wh.XEmEfw_qY9LPxEN3ohjp6XV5NMx_6","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/wh.XEmEfw_qY9LPxEN3ohjp6XV5NMx_6/category_tools/sword_bronze.png"},"0a29d230-3b41-4d5b-8fad-941f135bab0a":{"name":"sword_iron_1","sourceUrl":"assets/api/v1/animation-library/gamelab/V93hCvJVvI.pFUBh61E9lrxPuuzH8qSL/category_tools/sword_iron.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"V93hCvJVvI.pFUBh61E9lrxPuuzH8qSL","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/V93hCvJVvI.pFUBh61E9lrxPuuzH8qSL/category_tools/sword_iron.png"},"c164587b-9890-4883-bb4f-217ab9114daf":{"name":"sword_silver_1","sourceUrl":"assets/api/v1/animation-library/gamelab/UbUGGXbMThXASD8CPWHPEZvT9tZQ1mti/category_tools/sword_silver.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"UbUGGXbMThXASD8CPWHPEZvT9tZQ1mti","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/UbUGGXbMThXASD8CPWHPEZvT9tZQ1mti/category_tools/sword_silver.png"},"35afb012-3e74-4dc4-baa2-dce5863b3cb7":{"name":"sword_gold_1","sourceUrl":"assets/api/v1/animation-library/gamelab/iLdqI4S5qoqzfuegLsH2pCaQO..6JiGf/category_tools/sword_gold.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"iLdqI4S5qoqzfuegLsH2pCaQO..6JiGf","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/iLdqI4S5qoqzfuegLsH2pCaQO..6JiGf/category_tools/sword_gold.png"},"b9422940-48a3-4697-a282-48dd4a1c4d4f":{"name":"sword_diamond_1","sourceUrl":"assets/api/v1/animation-library/gamelab/oYvPFpo1uXNEkjK.wrPx4mdTNTQYlgL./category_tools/sword_diamond.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"oYvPFpo1uXNEkjK.wrPx4mdTNTQYlgL.","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/oYvPFpo1uXNEkjK.wrPx4mdTNTQYlgL./category_tools/sword_diamond.png"},"96025cb5-2dab-4cf1-a2d8-59b10a27313d":{"name":"bar","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":1,"looping":true,"frameDelay":12,"version":"fO_b1vUprg_Rt.UxRs3LIH8fMlMss_68","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":100},"rootRelativePath":"assets/96025cb5-2dab-4cf1-a2d8-59b10a27313d.png"},"aafc9ab4-fd1a-4e4f-9e1f-7ff981f1f2c3":{"name":"icon_health_potion","sourceUrl":null,"frameSize":{"x":225,"y":225},"frameCount":1,"looping":true,"frameDelay":12,"version":"ijwEKsAogPeI6QgxFRrBVtlUcZRLUhbh","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":225,"y":225},"rootRelativePath":"assets/aafc9ab4-fd1a-4e4f-9e1f-7ff981f1f2c3.png"},"76b1a804-8404-41fd-a3b4-1929f5e22dd7":{"name":"icon_speed_potion","sourceUrl":null,"frameSize":{"x":225,"y":225},"frameCount":1,"looping":true,"frameDelay":12,"version":"YCfQxSQ0WL3LORVH.fqA1ysCbJHkNCpI","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":225,"y":225},"rootRelativePath":"assets/76b1a804-8404-41fd-a3b4-1929f5e22dd7.png"},"ff80e8a6-f9ab-4a4b-9b01-580facc7fb6e":{"name":"rpgcharacter_06_1","sourceUrl":"assets/api/v1/animation-library/gamelab/_YiuzeciqQNeKYmJiXDkwIdSsA6FT9FE/category_fantasy/rpgcharacter_06.png","frameSize":{"x":206,"y":237},"frameCount":1,"looping":true,"frameDelay":2,"version":"_YiuzeciqQNeKYmJiXDkwIdSsA6FT9FE","categories":["fantasy"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":206,"y":237},"rootRelativePath":"assets/api/v1/animation-library/gamelab/_YiuzeciqQNeKYmJiXDkwIdSsA6FT9FE/category_fantasy/rpgcharacter_06.png"},"5329e14b-5d7e-4b97-8bbe-db7dc35b5646":{"name":"axe_bronze_1","sourceUrl":"assets/api/v1/animation-library/gamelab/oHI1vskAYfnuPak.OUFHvyuSDRrTsgtH/category_tools/axe_bronze.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"oHI1vskAYfnuPak.OUFHvyuSDRrTsgtH","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/oHI1vskAYfnuPak.OUFHvyuSDRrTsgtH/category_tools/axe_bronze.png"},"a168ed28-7043-427c-a26e-eee85849c123":{"name":"axe_iron_1","sourceUrl":"assets/api/v1/animation-library/gamelab/lwswqR_k2ZuI0Z.hjkd_s17PXirGHDJ4/category_tools/axe_iron.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"lwswqR_k2ZuI0Z.hjkd_s17PXirGHDJ4","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/lwswqR_k2ZuI0Z.hjkd_s17PXirGHDJ4/category_tools/axe_iron.png"},"092d4509-ecfd-45eb-bed1-4542253c8ed6":{"name":"axe_silver_1","sourceUrl":"assets/api/v1/animation-library/gamelab/58RMrPucUFC3ECq6_khWdQhfZJVB1Sev/category_tools/axe_silver.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"58RMrPucUFC3ECq6_khWdQhfZJVB1Sev","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/58RMrPucUFC3ECq6_khWdQhfZJVB1Sev/category_tools/axe_silver.png"},"ebddf5e6-0bfe-4268-80cf-cc1f06f1e7a4":{"name":"axe_diamond_1","sourceUrl":"assets/api/v1/animation-library/gamelab/nZ_Xngk8sTvxc82hSPs7yl6jUuGMhjDh/category_tools/axe_diamond.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"nZ_Xngk8sTvxc82hSPs7yl6jUuGMhjDh","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/nZ_Xngk8sTvxc82hSPs7yl6jUuGMhjDh/category_tools/axe_diamond.png"},"edadadb0-4def-4b01-b9d2-74e3d27e1dc5":{"name":"axe_gold_1","sourceUrl":"assets/api/v1/animation-library/gamelab/tRFq2DARU2a1bIch0R0AcXm74PDWU4zR/category_tools/axe_gold.png","frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":2,"version":"tRFq2DARU2a1bIch0R0AcXm74PDWU4zR","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/api/v1/animation-library/gamelab/tRFq2DARU2a1bIch0R0AcXm74PDWU4zR/category_tools/axe_gold.png"},"1dc67ec6-5ed0-4aee-8ab8-c2a6f4cddf4a":{"name":"alienGreen_1","sourceUrl":null,"frameSize":{"x":207,"y":289},"frameCount":1,"looping":true,"frameDelay":12,"version":"y9LduT4xGIKn5.UMiN0Xgf87ZBgJjV7B","categories":["fantasy"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":207,"y":289},"rootRelativePath":"assets/1dc67ec6-5ed0-4aee-8ab8-c2a6f4cddf4a.png"},"eb9192dd-e495-464a-ae71-1f1da0041074":{"name":"rpgcharacter_03_1","sourceUrl":null,"frameSize":{"x":246,"y":290},"frameCount":1,"looping":true,"frameDelay":12,"version":"XsrIAHIQGoM5.TkitS7xUed_KUTeQkPY","categories":["fantasy"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":246,"y":290},"rootRelativePath":"assets/eb9192dd-e495-464a-ae71-1f1da0041074.png"},"46a87492-69f6-484c-9749-ad007780d3da":{"name":"icon_wheat","sourceUrl":null,"frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":12,"version":"0EsR7i_Rr0dwIy7w8.3bMsMjqOe5dJGa","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/46a87492-69f6-484c-9749-ad007780d3da.png"},"7642a60d-26ca-49b6-bbfa-d68f07b7f6df":{"name":"icon_frost_heart","sourceUrl":null,"frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":12,"version":"hIXmB6du5GqmzdL_vSLSTtw5fW0t4pC7","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/7642a60d-26ca-49b6-bbfa-d68f07b7f6df.png"},"4bc6785c-b85e-4ec0-86b6-162af8f88e66":{"name":"enemy_slime","sourceUrl":null,"frameSize":{"x":40,"y":38},"frameCount":1,"looping":true,"frameDelay":12,"version":"A6G.Yx7CKMI3Q_gKAM2DfOCT52laQEot","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":40,"y":38},"rootRelativePath":"assets/4bc6785c-b85e-4ec0-86b6-162af8f88e66.png"},"ea9055ee-733d-42d1-a400-b0bdc3118068":{"name":"bowArrow_1","sourceUrl":null,"frameSize":{"x":260,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"5Uqzr0ivEMW_c.3aQ8YQH00Ul0eN5AzU","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":260},"rootRelativePath":"assets/ea9055ee-733d-42d1-a400-b0bdc3118068.png"},"8ee72428-64f5-4ded-b785-ca0fe8bfe6c1":{"name":"icon_bow_2","sourceUrl":null,"frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":12,"version":"IFGImkeQvSFqmzsztzyJ4BAwLWxbeyNB","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/8ee72428-64f5-4ded-b785-ca0fe8bfe6c1.png"},"c0490334-ca1b-46e8-9d00-28d95fcf1488":{"name":"icon_arrow_1","sourceUrl":null,"frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":12,"version":"rAW9EYYVVPPlWTWu7zSlG3lpu_4FAD9G","categories":["tools"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/c0490334-ca1b-46e8-9d00-28d95fcf1488.png"},"7c4bcf64-6483-45d5-bfc6-c3264a808e8f":{"name":"snack_doritos","sourceUrl":null,"frameSize":{"x":128,"y":128},"frameCount":1,"looping":true,"frameDelay":12,"version":"_OLGqB5.1XH8Ofj3mlJDRer4YtWIYjsJ","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":128,"y":128},"rootRelativePath":"assets/7c4bcf64-6483-45d5-bfc6-c3264a808e8f.png"},"e8f7d2c4-a691-4156-a3fd-6ca34c85fd4c":{"name":"rpgcharacter_20_1","sourceUrl":null,"frameSize":{"x":320,"y":250},"frameCount":1,"looping":true,"frameDelay":12,"version":"nH_d1dP3pE_oIh1.tox1O5rWZwoFIO5M","categories":["fantasy"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":320,"y":250},"rootRelativePath":"assets/e8f7d2c4-a691-4156-a3fd-6ca34c85fd4c.png"},"987c4c2f-7655-4fdc-8dae-f5d2d063275c":{"name":"icon_sap","sourceUrl":null,"frameSize":{"x":148,"y":148},"frameCount":1,"looping":true,"frameDelay":12,"version":"f7_VtsWDRdJgyTwiM9k80ltGbGUhYzQV","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":148,"y":148},"rootRelativePath":"assets/987c4c2f-7655-4fdc-8dae-f5d2d063275c.png"},"23c399db-9226-4dd8-83e4-86e94d401f02":{"name":"tree_oak","sourceUrl":null,"frameSize":{"x":88,"y":110},"frameCount":1,"looping":true,"frameDelay":12,"version":"4ZFlxIX7E9T6L8oLwxZN1iS1CXEnRV.7","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":88,"y":110},"rootRelativePath":"assets/23c399db-9226-4dd8-83e4-86e94d401f02.png"},"7e6ef9cb-1fdf-42b3-883b-3fdea0ee1cd5":{"name":"slime_red","sourceUrl":null,"frameSize":{"x":50,"y":46},"frameCount":1,"looping":true,"frameDelay":12,"version":"rZbEB.R1FqptOo.mCqfaz4XFXolOeQb2","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":50,"y":46},"rootRelativePath":"assets/7e6ef9cb-1fdf-42b3-883b-3fdea0ee1cd5.png"},"6049dbbe-00b4-48e3-9a58-1a0c9b4c72c0":{"name":"icon_wood","sourceUrl":"assets/v3/animations/cb54ddea-3501-4198-975f-18ac975b8f7f/6049dbbe-00b4-48e3-9a58-1a0c9b4c72c0.png","frameSize":{"x":148,"y":148},"frameCount":1,"looping":true,"frameDelay":4,"version":"7Vqppy_wbA18YN7Dbe8zDnYLUOegNPeW","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":148,"y":148},"rootRelativePath":"assets/v3/animations/cb54ddea-3501-4198-975f-18ac975b8f7f/6049dbbe-00b4-48e3-9a58-1a0c9b4c72c0.png"},"76a2751c-0394-4e7e-86d4-2878dde1a5c7":{"name":"bow_1","sourceUrl":null,"frameSize":{"x":260,"y":260},"frameCount":1,"looping":true,"frameDelay":12,"version":"fOYh81IjGkkLvuDNnrszIvdjr0WjaQE1","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":260,"y":260},"rootRelativePath":"assets/76a2751c-0394-4e7e-86d4-2878dde1a5c7.png"},"7384bd26-0c09-4b67-8916-b15696f775fd":{"name":"coconut_1","sourceUrl":null,"frameSize":{"x":108,"y":106},"frameCount":1,"looping":true,"frameDelay":12,"version":"4A_SdMRa.W.LQJ3J_nE9mDrmU79Pqll0","categories":["food"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":108,"y":106},"rootRelativePath":"assets/7384bd26-0c09-4b67-8916-b15696f775fd.png"},"7b472a6a-5df2-40e4-9c2e-0cc5080ad8d1":{"name":"sticker_49_1","sourceUrl":null,"frameSize":{"x":50,"y":80},"frameCount":1,"looping":true,"frameDelay":12,"version":"l8vTRGgmMz66gS2H9C2r7K6CMqKbzQ0V","categories":["stickers"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":50,"y":80},"rootRelativePath":"assets/7b472a6a-5df2-40e4-9c2e-0cc5080ad8d1.png"},"a2f5cc91-baca-4b1e-9a98-055a52258dcf":{"name":"sword2_1","sourceUrl":null,"frameSize":{"x":79,"y":80},"frameCount":1,"looping":true,"frameDelay":12,"version":"NH70dXzalWduOG5qT6Uns7tZ8_GvEB33","categories":["video_games"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":79,"y":80},"rootRelativePath":"assets/a2f5cc91-baca-4b1e-9a98-055a52258dcf.png"},"62d05b6b-9a75-4066-a582-0f34948d0d18":{"name":"chest_open","sourceUrl":null,"frameSize":{"x":53,"y":52},"frameCount":1,"looping":true,"frameDelay":12,"version":"GK79DxwFn_jv6y7QtEE2pKemJPczVgRy","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":53,"y":52},"rootRelativePath":"assets/62d05b6b-9a75-4066-a582-0f34948d0d18.png"},"6df92f8a-08b0-41bc-810f-57b5d9e18f0c":{"name":"chest","sourceUrl":null,"frameSize":{"x":57,"y":52},"frameCount":1,"looping":true,"frameDelay":12,"version":"R9e5NqQV1CoxeVGsCpzEZB637Dc8ONM3","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":57,"y":52},"rootRelativePath":"assets/6df92f8a-08b0-41bc-810f-57b5d9e18f0c.png"},"d74a10e2-8d47-4a1f-8e56-56ec921c14d1":{"name":"animation_1","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"05G6keD6EgmxMK.oF0ktILEa8gbpcYMN","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/d74a10e2-8d47-4a1f-8e56-56ec921c14d1.png"},"f6c4aba8-5cbf-48dc-b7ec-5f034fa1f67f":{"name":"PC","sourceUrl":null,"frameSize":{"x":200,"y":71},"frameCount":1,"looping":true,"frameDelay":12,"version":"6Qf503aYnd_RevLPqs3rEMCqUy3xJFsT","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":71},"rootRelativePath":"assets/f6c4aba8-5cbf-48dc-b7ec-5f034fa1f67f.png"},"1f6ffc95-1472-4d9d-bd4b-e7f5ee1c201c":{"name":"mobiile","sourceUrl":null,"frameSize":{"x":200,"y":71},"frameCount":1,"looping":true,"frameDelay":12,"version":"SmkUuABCcNqhh354uajFl4GVmaLj6X4M","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":200,"y":71},"rootRelativePath":"assets/1f6ffc95-1472-4d9d-bd4b-e7f5ee1c201c.png"},"71b71ec5-f5c4-431c-9dc4-3c07b41bb7fa":{"name":"space_1","sourceUrl":"assets/api/v1/animation-library/gamelab/qoFFPgWiydir6HZwldQy.Fmh8NmNhTI9/category_backgrounds/background_space.png","frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":2,"version":"qoFFPgWiydir6HZwldQy.Fmh8NmNhTI9","categories":["backgrounds"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/api/v1/animation-library/gamelab/qoFFPgWiydir6HZwldQy.Fmh8NmNhTI9/category_backgrounds/background_space.png"},"46dc0e79-ea65-4f83-84c3-2bdf3945401c":{"name":"goldui16_result_1","sourceUrl":"assets/api/v1/animation-library/gamelab/6NYfpZPLRo55E4BW8CrSBVVDlWAP4h5a/category_icons/goldui16_result.png","frameSize":{"x":396,"y":392},"frameCount":1,"looping":true,"frameDelay":2,"version":"6NYfpZPLRo55E4BW8CrSBVVDlWAP4h5a","categories":["icons"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":396,"y":392},"rootRelativePath":"assets/api/v1/animation-library/gamelab/6NYfpZPLRo55E4BW8CrSBVVDlWAP4h5a/category_icons/goldui16_result.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

var bg = createSprite(200, 200);
bg.setAnimation("map");
bg.scale = 1.7;

var teleports = createGroup();


var selectionSprite;
var iconSprites = []; // one sprite per inventory slot
var enemies = createGroup();
var npcs = createGroup();
var trees = createGroup();
var droppedItems = createGroup();
var chests = createGroup();
var pollmenu = createGroup();

var saveButton = createSprite(341, 360, 60, 30);
saveButton.visible = false;

var loadButton = createSprite(341, 320, 60, 30);
loadButton.shapeColor = "green";

var saveMenuOpen = false;
var currentSaveCode = "";
var codeTiles = [];
var typedCode = "";
var maxCodeLength = 50; // change if needed
var loadMenuOpen = false;

var talkingTo = null;
var dialogueOpen = false;
var dialogueText = "";
var tutorialOpen = true;
var tutorialText = "Welcome! Use the WASD Keys, Arrows, Or The Joystick(Mobile) to move. Press SPACE(The Orange Side Button on Mobile) to interact, use your held item, and talk. Click the number keys(1-8) or tap the Item slots to switch Items. On PC, click Q to drop Items & B to switch Bags. You can press o on PC to hide mobile controls";

showMobileControls(true, true, false, true);
var control = false;

var player = createSprite(200, 200);
player.setAnimation("knight"); 
player.scale = 0.5;
drawSprites();

var poll = createSprite(200, 200);
poll.setAnimation("space_1"); 
pollmenu.add(poll);
drawSprites();

var PC = createSprite(200, 280);
PC.setAnimation("PC"); 
pollmenu.add(PC);
drawSprites();

var MOBILE = createSprite(200, 190);
MOBILE.setAnimation("mobiile"); 
pollmenu.add(MOBILE);
drawSprites();

var slotPositions = [];

var userData = {
  speed: 0.4,
  health: 100,
  popcorn: 40,
  attackDelay: 1
};

var slotSize = 30;
var slotGap = 8;
var hotbarY = 20;
var selectedSlot = 0;


var exitTop = createSprite(200, 5, 400, 10);
var exitBottom = createSprite(200, 395, 400, 10);
var exitLeft = createSprite(5, 200, 10, 400);
var exitRight = createSprite(395, 200, 10, 400);
var allowNextClick = false;


exitTop.visible = false;
exitBottom.visible = false;
exitLeft.visible = false;
exitRight.visible = false;

var itemIcons = {
  "Bronze Sword": "sword_bronze_1", "Coconut": "coconut_1",
  "Stone Sword": "sword_iron_1",
  "Iron Sword": "sword_silver_1",
  "Gold Sword": "sword_gold_1", "Wood": "icon_wood",
  "Diamond Sword": "sword_diamond_1",
  "Health Potion": "icon_health_potion", "Arrow": "icon_arrow_1",
  "Sap": "icon_sap", "Bronze Axe": "axe_bronze_1",
  "Stone Axe": "axe_iron_1", "Iron Axe": "axe_silver_1",
  "Gold Axe": "axe_gold_1", "Diamond Axe":"axe_diamond_1",
  "Wheat": "icon_wheat", "Frost Heart": "icon_frost_heart",
  "Bow": "icon_bow_2", "Speed Potion": "icon_speed_potion", "Doritos": "snack_doritos"
};


var inventoryPages = [
[
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0}
],

[
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0},
 {name:"", amount:0}
]
];

var currentPage = 0;
var inventory = inventoryPages[currentPage];


// Optional: selection highlight sprite (behind icons)
selectionSprite = createSprite(0, hotbarY + slotSize / 2);
selectionSprite.shapeColor = color(255, 255, 255, 150); // semi-transparent white
selectionSprite.scale = 1;
selectionSprite.depth = 10; // lower than icons

// Item icon sprites (always on top)
iconSprites = [];
for (var i = 0; i < inventory.length; i++) {
  var icon = createSprite(0, 0);
  if (inventory[i].name !== "" && itemIcons[inventory[i].name]) {
    icon.setAnimation(itemIcons[inventory[i].name]); // animation from tab
  }
  icon.scale = 0.6;
  icon.depth = 3; // higher than selection
  iconSprites.push(icon);
}
 

var walls = createGroup();
var currentArea = 1;
var soundNames = [
  "1-20.-Mii-Fashion-Plaza-(mp3cut.net).mp3",
  "assets/mixkit-air-woosh-1489.mp3",
  "assets/minecraft-doors-open.mp3",
  "assets/-Official--Doodle-Champion-Island-Games---Indoors--TubeRipper.net-.mp3",
  "assets/se_link_special_N01.mp3",
  "assets/se_link_special_N03.mp3",
  "assets/mixkit-wood-hard-hit-2182.mp3",
  "https://lambda.vgmtreasurechest.com/soundtracks/super-mario-bros.-wonder-switch-gamerip-2023/hirlepll/1-07.%20Underground.mp3"
  ];



 var zoneData = {

  1: {
    text_color: "white",
    frame: 0,

  music: soundNames[0],
  
  chests: [
      {
        x: 90,
        y: 300,
        items: [
        {name:"Bronze Axe", amount:1},
        {name:"Coconut", amount:4},
        {name:"Arrow", amount:25},
        ],
        opened: false
      }
    ],
  

    walls: [[40,200,40,400], [360,200,50,400], [200,390,400,100]],

    exits: { top: 2, bottom: null, left: null, right: null },
    
  },
  2: {
    frame: 1,
text_color: "white",

music: soundNames[0],

    walls: [[40,200,60,400], [317,337,170,150], [317,80,170,150]],

    exits: { top: 3, bottom: 1, left: null, right: 4 }
  },

  3: {
    frame: 2,
    text_color: "black",

music: soundNames[0],

    walls: [[40,133,60,310], [360,200,50,400], [200,200,400,100], [28, 382, 62,40]],

    npcs: [
      { x:108, y:314, anim:"rpgcharacter_06_1",
        text:"Sup, I am part of the reaper people, if you want come visit my people in the Reaper Tower" 
        , isTrader: false
      }
    ],

    exits: { top: null, bottom: 2, left: 10, right: null }
  },

  4: {
    frame: 3,

text_color: "white",
music: soundNames[0],

    walls: [[340,200,100,400], [40,80,170,150], [40,337,170,200]],

    exits: { top: 6, bottom: 5, left: 2, right: null }
  },

  5: {
    frame: 4,
    
    text_color: "white",
    
    music: soundNames[0],

    walls: [[40,80,140,150], [360,80,140,150], [200,390,400,100], [40,200,10,400], [360,200,10,400]],

   npcs: [
  { 
    x: 189, 
    y: 306, 
    anim: "alienGreen_1",
    text: "Hello Traveler! I will give you 10 Wheat for 20 Popcorn.",
    isTrader: true,
    trade: { 
      itemNeeded: "Popcorn", 
      amountNeeded: 20, 
      rewardName: "Wheat", 
      rewardAmount: 10 
    }
  }
],

    exits: { top: 4, bottom: null, left: null, right: null }
  },
  
  6: {
    frame: 5,
    
    text_color: "white",
    
    music: soundNames[0],

    walls: [[40,200,40,400], [374, 296, 50, 260], [176, 124, 240, 208], [374, 40, 50, 80]],

teleports: [
  {
    x: 174, y: 234, w: 50, h: 50, target: 7, spawnX: 195, spawnY: 320, text: "Enter House", sound: soundNames[2]
  }
],

    exits: { top: null, bottom: 4, left: null, right: 9 }
  },

  7: {
    frame: 6,
    music: soundNames[3],
    
    text_color: "white",

    walls: [[40,200,20,400], [360,200,30,400], [200, 370, 400, 25], [148, 52, 260, 98], [227, 180, 234, 30], [289, 284, 86, 81]],

teleports: [
  {
    x: 195, y: 350, w: 50, h: 50, target: 6, spawnX: 174, spawnY: 234, text: "Exit House", sound: soundNames[2]
  }
],

    npcs: [
      { x:121, y:278, anim:"rpgcharacter_03_1",
        text:"Good Morning, Welcome To Lunar Village, It's very Nice here" 
        , isTrader: false,
      }
    ],

    exits: { top: 8, bottom: null, left: null, right: null }
  }, 8: {
    
    text_color: "white",
    
    frame: 7,
    music: soundNames[3],

    walls: [[40,200,20,400], [360,200,30,400], [170, 285, 250, 231], [200, 20, 400, 28]],

    npcs: [
      { x:129, y:138, anim:"rpgcharacter_20_1",
        text:"Hi, If you want, I will give you something special if you give me 40 Arrows" 
        , isTrader: true,
        trade: { 
      itemNeeded: "Arrow", 
      amountNeeded: 40, 
      rewardName: "Doritos", 
      rewardAmount: 2 
    }
      }
    ],

    exits: { top: null, bottom: 7, left: null, right: null }
  },
  9: {
    frame: 8,
    
    text_color: "white",

music: soundNames[0],

    walls: [[30, 40, 50, 80], [30, 296, 50, 260], [360,200,50,400], [242, 132, 153, 242], [329, 8, 50, 36]],

    exits: { top: 11, bottom: null, left: 6, right: null }
  },
  10: {
    frame: 9,

music: soundNames[7],

text_color: "white",

    walls: [[5,200,40,400], [200,390,400,100], [173, 163, 150, 76], [370, 121, 54,254]],

    exits: { top: null, bottom: null, left: null, right: 3 },
    
    enemies: [
      {x: 136, y: 230, anim: "slime_red", health: 100, type: "red slime"},
      {x: 282, y: 120, anim: "slime_red", health: 100, type: "red slime"},
      {x: 226, y: 242, anim: "slime_red", health: 100, type: "red slime"},
      ]
  }, 
  11: {
    frame: 10,
    
    text_color: "white",

music: soundNames[0],

trees: [
    {x: 200, y: 250, anim: "tree_oak", health: 10, type: "oak"},
    {x: 248, y: 302, anim: "tree_oak", health: 10, type: "oak"},
    {x: 294, y: 66, anim: "tree_oak", health: 10, type: "oak"},
    {x: 181, y: 96, anim: "tree_oak", health: 10, type: "oak"},
    {x: 65, y: 249, anim: "tree_oak", health: 10, type: "oak"},
    {x: 244, y: 117, anim: "tree_oak", health: 10, type: "oak"},
    {x: 66, y: 134, anim: "tree_oak", health: 10, type: "oak"},
    {x: 305, y: 242, anim: "tree_oak", health: 10, type: "oak"}
  ],

    walls: [[8, 278, 25,256], [282, 378, 231, 34], [377, 366, 40, 70], [373, 112, 46, 216], [189, 8, 400, 33]],

    exits: { top: null, bottom: 9, left: null, right: null }
  },
};

var gameState = "poll";

var nextButton = createSprite(200, 300);
nextButton.setAnimation("goldui16_result_1");
nextButton.visible = false;
nextButton.scale = 0.26;

var tileIndex = 0;


var baseChars = "ABCDEFhijlvyz0124589!@&;$";

for (var row = 0; row < 5; row++) {
  for (var col = 0; col < 5; col++) {

    var tile = createSprite(100 + col * 40, 120 + row * 40, 35, 35);
    tile.shapeColor = "white";

    tile.char = baseChars[tileIndex];

    codeTiles.push(tile);

    tileIndex++;
  }
}

function draw() {
  bg.setFrame(zoneData[currentArea].frame);
  background(0);
  // DRAW ALL SPRITES LAST
  drawSprites();

  // POLL SCREEN
  if (gameState == "poll") {
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(20);
    text("Choose Your Device", 200, 120);
    handlePoll();
  }

  // SAVE TUTORIAL
  else if (gameState == "saveTutorial") {
    nextButton.visible = true;

    fill("white");
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(20);

    text(wrapText("How To Save Your Game", 50), 200, 20);
    text(wrapText("Click The Save Button To Get Your Code, Write It Down", 30), 200, 82);
    text(wrapText("Click The Load Button, & Enter Your Code Later To Go To Where You Left Off", 30), 200, 150);
    text(wrapText("(The Save & load System Does Not Work Right Now)", 30), 200, 210);
    if (allowNextClick && mouseWentDown("leftButton") && mouseIsOver(nextButton)) {
      gameState = "game";
      poll.destroy();
      nextButton.destroy();
      loadZone(currentArea);
    }

    allowNextClick = true;
  }

  // MAIN GAME
  else if (gameState == "game") {
    bar.visible = true;

    handlePlayer();
    pickUpItem();
    handleNPCInteraction();
    drawDialogue();
    handleTeleportZones();

    drawHotbar();
    handleHotbarKeys();
    handleHotbarClick();
    holdItem();
    useHeldItem();

    drawHealthBar();
    handleBow();
    handleArrows();

    handleNeeds();
    handleEnemies();
    handleEffectsDisplay();
    handleChests();
  }

  // SAVE BUTTON
  if (mouseDown("leftButton") && mouseIsOver(saveButton)) {
    generateSaveCode();
  }

  // SAVE MENU
  if (saveMenuOpen) {
    fill("#ead264");
    stroke("black");
    rect(84, 50, 224, 100, 10); // menu box

    fill("black");
    textAlign(CENTER, TOP);
    noStroke();
    textSize(12);
    text("Your Save Code:", 200, 60);

    textSize(10);
    text(wrapText(currentSaveCode, 60), 196, 82); // wrap inside box

    textSize(9);
    text("Click anywhere to close", 200, 122);

    // Close menu
    if (mouseWentDown("leftButton")) {
      saveMenuOpen = false;
    }
  }

  // LOAD MENU
  if (loadMenuOpen) {

    // Draw menu box
    fill("#ead264");
    stroke("black");
    rect(70, 60, 230, 280, 10);

    fill("black");
    textSize(16);
    textAlign(CENTER, TOP);
    text("Enter Save Code", 185, 70);

    // Draw code tiles safely
for (var i = 0; i < codeTiles.length; i++) {
  var t = codeTiles[i];
  if (!t) continue; // skip if undefined

  // provide default values if missing
  var tx = t.x || 0;
  var ty = t.y || 0;
  var tw = t.width || 30;
  var th = t.height || 30;
  var ch = t.char || "";

  fill("#cccccc");
  stroke("black");
  rect(tx - tw/2, ty - th/2, tw, th, 5);

  fill("black");
  textAlign(CENTER, CENTER);
  textSize(14);
  text(ch, tx, ty);
  noStroke();
}

    // Draw typed code
    fill("black");
    textSize(12);
    textAlign(LEFT, TOP);
    text(typedCode, 110, 320);

    // Draw Submit button
    fill("#6ccf6c");
    rect(86, 357, 80, 30, 5);
    fill("white");
    textAlign(CENTER, CENTER);
    text("Submit", 124, 373);

    // Draw Cancel button
    fill("#cf6c6c");
    rect(192, 357, 80, 30, 5);
    fill("white");
    text("Cancel", 227, 373);

    // Handle clicks inside load menu
    if (mouseWentDown("leftButton")) {
      // Click tiles
      for (var i = 0; i < codeTiles.length; i++) {
        var t = codeTiles[i];
        if (
          mouseX > t.x - t.width/2 &&
          mouseX < t.x + t.width/2 &&
          mouseY > t.y - t.height/2 &&
          mouseY < t.y + t.height/2
        ) {
          if (typedCode.length < maxCodeLength) {
            typedCode += t.char;
          }
        }
      }

      // Click Submit
      if (mouseX > 80 && mouseX < 164 && mouseY > 355 && mouseY < 381) {
        loadSaveCode(typedCode); // your load function
        loadMenuOpen = false;
        typedCode = "";
      }

      // Click Cancel
      if (mouseX > 188 && mouseX < 277 && mouseY > 355 && mouseY < 381) {
        loadMenuOpen = false;
        typedCode = "";
      }
    }

  }

  // Show/Hide tiles based on menu state
  for (var i = 0; i < codeTiles.length; i++) {
    codeTiles[i].visible = loadMenuOpen;
  }

  // Open load menu on button click
  if (mouseWentDown("leftButton") && loadButton.overlapPoint(mouseX, mouseY)) {
    loadMenuOpen = true;
    typedCode = ""; // reset code when opening
  }
}

function handlePlayer() {
  handleCollision();
  if (!hasSpeed) {
  if (isDrinking || isChargingBow || isEating) {
    userData.speed = 0.08;
  } else {
    userData.speed = 0.4;
  }} else {
    userData.speed = 0.55;
  }
  
  if (hasAttackSpeed) {
    userData.attackDelay = 2;
  } else {
     userData.attackDelay = 1;
  }
  if (keyDown("left") || keyDown("a")) {
 player.velocityX = player.velocityX - userData.speed;
   player.mirrorX(-1);
}
   if (keyDown("right") || keyDown("d")) {
 player.velocityX = player.velocityX + userData.speed;
  player.mirrorX(1);
}
   if (keyDown("up") || keyDown("w")) {
 player.velocityY = player.velocityY - userData.speed;
  
}
  if (keyDown("down") || keyDown("s")) {
  player.velocityY = player.velocityY + userData.speed;
  
}
   player.velocityX = player.velocityX * 0.9;
    player.velocityY = player.velocityY * 0.9;
}

var currentMusic = null; // store the currently playing sound
var textColor = "black"
function loadZone(id) {
  currentArea = id;
textColor = zoneData[currentArea].text_color;
  bg.setFrame(zoneData[id].frame);

  // ----- CLEAR OLD WALLS -----
  for (var i = walls.length - 1; i >= 0; i--) {
    walls[i].remove();
  }

  clearGroup(enemies);
  clearGroup(npcs);
  clearGroup(trees);

  // ----- BUILD NEW WALLS -----
  var w = zoneData[id].walls;
  for (var i = 0; i < w.length; i++) {
    var wall = createSprite(w[i][0], w[i][1], w[i][2], w[i][3]);
    wall.visible = false;
    walls.add(wall);
  }

  // ----- SPAWN ENEMIES -----
  var e = zoneData[id].enemies || [];
  for (var i = 0; i < e.length; i++) {
    var enemy = createSprite(e[i].x, e[i].y);
    enemy.setAnimation(e[i].anim);
    enemies.add(enemy);
    enemy.type = e[i].type;
    enemy.health = e[i].health || 100;
  }

  // ----- SPAWN TREES -----
  var t = zoneData[id].trees || [];
  for (var i = 0; i < t.length; i++) {
    var tree = createSprite(t[i].x, t[i].y);
    tree.setAnimation(t[i].anim);
    trees.add(tree);
    tree.health = t[i].health;
    tree.type = t[i].type;
    tree.depth = 4.4;
  }

  // ----- SPAWN NPCS -----
  var npcData = zoneData[id].npcs || [];
  for (var i = 0; i < npcData.length; i++) {
    var n = createSprite(npcData[i].x, npcData[i].y);
    n.setAnimation(npcData[i].anim);
    n.scale = 0.2;
    n.dialogue = npcData[i].text;
    npcs.add(n);
    n.isTrader = npcData[i].isTrader ;
n.trade = npcData[i].trade;
  }

  // ----- MUSIC HANDLING -----
  var zoneMusic = zoneData[id].music;
  if (currentMusic !== zoneMusic) {
    if (currentMusic) stopSound(currentMusic); // stop old music if any
    currentMusic = zoneMusic;
    playSound(currentMusic, true); // looped
  }

  // ----- CLEAR OLD TELEPORTS -----
  clearGroup(teleports);

  // ----- SPAWN TELEPORT ZONES -----
  var tp = (zoneData[id].teleports || []);
  for (var i = 0; i < tp.length; i++) {
    var data = tp[i];
    if (!data) continue;

    var t = createSprite(data.x || 0, data.y || 0, data.w || 40, data.h || 40);
    t.visible = false;
    t.x = data.x;
    t.y = data.y;
    t.text = data.text;
    t.sound = data.sound;
    t.targetZone = data.target || id;
    t.spawnX = data.spawnX || player.x;
    t.spawnY = data.spawnY || player.y;
    t.label = data.text || "";
    teleports.add(t);
  }
  // Clear old dropped items
clearGroup(droppedItems);

// Spawn dropped items for this zone
var zoneDrops = zoneData[id].droppedItems || [];
for (var i = 0; i < zoneDrops.length; i++) {
  var d = zoneDrops[i];
  var drop = createSprite(d.x, d.y);
  drop.setAnimation(itemIcons[d.itemName] || "icon_placeholder");
  drop.scale = 0.3;
  drop.itemName = d.itemName;
  drop.amount = d.amount;
  droppedItems.add(drop);
}
// ----- SPAWN CHESTS -----
clearGroup(chests);

var chestData = zoneData[id].chests || [];
for (var i = 0; i < chestData.length; i++) {
  var c = chestData[i];

  spawnChest(c.x, c.y, c.items);
}
}

function handleCollision() {
   player.collide(walls);
   enemies.collide(walls);

  var exits = zoneData[currentArea].exits;

  if (player.overlap(exitTop) && exits.top) {
    loadZone(exits.top);
    player.y = 350;
    playSound(soundNames[1], false);
  }

  if (player.overlap(exitBottom) && exits.bottom) {
    loadZone(exits.bottom);
    player.y = 50;
    playSound(soundNames[1], false);
  }

  if (player.overlap(exitLeft) && exits.left) {
    loadZone(exits.left);
    player.x = 350;
    playSound(soundNames[1], false);
  }

  if (player.overlap(exitRight) && exits.right) {
    loadZone(exits.right);
    player.x = 50;
    playSound(soundNames[1], false);
  }

  
  
}

// --- CREATE HOTBAR BAR ONCE ---
var bar = createSprite(200, 35);
bar.setAnimation("bar"); // use your bar animation from tab
bar.scale = 4.0;
bar.visible = false;
bar.depth = 4.5; // behind selection & icons

function drawHotbar() {

  var totalWidth = inventory.length * slotSize + (inventory.length - 1) * slotGap;
  var startX = 200 - totalWidth / 2;

  // ----- DRAW SLOTS -----
  for (var i = 0; i < inventory.length; i++) {
    var x = startX + i * (slotSize + slotGap);
    if (i === selectedSlot) {
      stroke("#ffffff");
      strokeWeight(4);
      fill(255, 255, 255, 0);
    } else {
      stroke("#b8a13f");
      strokeWeight(2);
      fill(255, 255, 255, 0);
    }
    rect(x, hotbarY, slotSize, slotSize, 8);

    // Save slot positions for mouse clicks
    slotPositions[i] = { x: x, y: hotbarY, w: slotSize, h: slotSize };
  }

  // ----- MOVE SELECTION HIGHLIGHT -----
  selectionSprite.position.x = startX + selectedSlot * (slotSize + slotGap) + slotSize / 2;
  selectionSprite.position.y = hotbarY + slotSize / 2;
  selectionSprite.width = slotSize;
  selectionSprite.height = slotSize;

  // ----- UPDATE ICON SPRITES -----
  for (var i = 0; i < inventory.length; i++) {
    var x = startX + i * (slotSize + slotGap) + slotSize / 2;
    var y = hotbarY + slotSize / 2;
    var icon = iconSprites[i];
   
icon.scale = 0.25;
    icon.depth += bar.depth;
    icon.position.x = x;
    icon.position.y = y;

    var itemName = inventory[i].name;

// show/hide
icon.visible = itemName !== "";

// ⭐ IMPORTANT: update animation when item changes
if (itemName !== "" && itemIcons[itemName]) {
  if (icon.getAnimationLabel() !== itemIcons[itemName]) {
    icon.setAnimation(itemIcons[itemName]);
  }
}

    // Amounts (text)
    if (inventory[i].amount > 1) {
      textFont("Tahoma");
      fill("white");
      noStroke();
      textSize(14);
      textAlign(RIGHT, BOTTOM);
      text(inventory[i].amount, startX + i * (slotSize + slotGap) + slotSize - 4, hotbarY + slotSize - 2);
    }
  }
}

function handleHotbarKeys() {
  if (keyWentDown("1")) selectedSlot = 0;
  if (keyWentDown("2")) selectedSlot = 1;
  if (keyWentDown("3")) selectedSlot = 2;
  if (keyWentDown("4")) selectedSlot = 3;
  if (keyWentDown("5")) selectedSlot = 4;
  if (keyWentDown("6")) selectedSlot = 5;
  if (keyWentDown("7")) selectedSlot = 6;
  if (keyWentDown("8")) selectedSlot = 7;
}

function handleHotbarClick() {
  if (mouseWentDown()) {
    for (var i = 0; i < slotPositions.length; i++) {
      var s = slotPositions[i];

      if (
        mouseX > s.x &&
        mouseX < s.x + s.w &&
        mouseY > s.y &&
        mouseY < s.y + s.h
      ) {
        selectedSlot = i;
      }
    }
  }
}

var heldItem = createSprite(200, 200);
heldItem.visible = false;
console.log(player.depth + 1)

function holdItem() {
  var held = inventory[selectedSlot].name;
  if (held == "") {
    heldItem.visible = false;
  } else {
    heldItem.visible = true;
  }

  if (held !== "") {
    heldItem.visible = true;
    heldItem.depth = 4;
    heldItem.scale = 0.45;

    // position
    heldItem.x = player.x + player.mirrorX() * 27;
    heldItem.y = player.y;

    // flip with player
    heldItem.mirrorX(player.mirrorX());

    // set correct animation
    if (held == "Bow") {
  if (isChargingBow) {
    heldItem.setAnimation("bowArrow_1");
  } else {
    heldItem.setAnimation("bow_1");
  }
} else {
  heldItem.setAnimation(itemIcons[held]);
}

    // ⭐ APPLY SWING ROTATION FOR SWORD/AXE
    if (isAttacking && held.indexOf("Sword") !== -1) {
      heldItem.rotation = swingAngle * player.mirrorX();
    } else if (isAxe && held.indexOf("Axe") !== -1) {
      heldItem.rotation = axeAngle * player.mirrorX();
    } else {
      heldItem.rotation = 0;
    }

  } else {
    heldItem.visible = false;
    heldItem.rotation = 0;
  }
}



function handleNPCInteraction() {
  talkingTo = null;

  for (var i = 0; i < npcs.length; i++) {
    var npc = npcs[i];

    // check if player is near this NPC
    if (player.overlap(npc)) {
      talkingTo = npc;

      textFont("Arial");
      fill("black");
      textSize(9);
      textAlign(CENTER, CENTER);

      // Show prompt based on NPC type and state
      if (npc.isTrader) {
        if (!npc.talkedTo && !dialogueOpen) {
          text("Click SPACE to Talk", npc.x, npc.y - 36);
        } else if (npc.talkedTo && !npc.traded) {
          text("Click SPACE to Trade", npc.x, npc.y - 36);
        }
      } else if (!dialogueOpen) {
        text("Click SPACE to Talk", npc.x, npc.y - 36);
      }

      // SPACE pressed → interact
      if (keyWentDown("space")) {

        // NORMAL NPC
        if (!npc.isTrader) {
          dialogueOpen = true;
          dialogueText = npc.dialogue;

        // TRADER NPC
        } else {

          // Step 1: show dialogue
          if (!npc.talkedTo) {
            dialogueOpen = true;
            dialogueText = npc.dialogue; // shows trade info
            npc.talkedTo = true;

          // Step 2: perform trade
          } else if (npc.talkedTo && !npc.traded) {
            var success = tradeNPC(
              npc,
              npc.trade.itemNeeded,
              npc.trade.amountNeeded,
              npc.trade.rewardName,
              npc.trade.rewardAmount
            );

            npc.traded = true;
            // Messages handled inside tradeNPC()
          }
        }
      }

      // Only handle the first overlapping NPC
      break;
    }
  }

  // Close dialogue (X or tap)
  if (dialogueOpen && (mouseWentDown("leftButton") || keyWentDown("x"))) {
    dialogueOpen = false;
  }
}

function drawDialogue() {
  if (!dialogueOpen) return;

  // box
  fill(0, 0, 0, 180);
  stroke("white");
  strokeWeight(2);
  rect(50, 300, 300, 70, 10);

  // text
  fill("white");
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(16);
  text(wrapText(dialogueText, 40), 200, 335);
  
  fill("white");
  noStroke();
  textSize(9);
  text("Click X or Tap To Close", 109, 360);
}

// Wrap text for a dialogue box
function wrapText(text, maxCharsPerLine) {
  var words = text.split(" ");
  var lines = [];
  var currentLine = "";

  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    if ((currentLine + (currentLine ? " " : "") + word).length <= maxCharsPerLine) {
      currentLine += (currentLine ? " " : "") + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  return lines.join("\n");
}

function handleTeleportZones() {
  if (dialogueOpen) return;
  if (!teleports || teleports.length === 0) return;

  for (var i = 0; i < teleports.length; i++) {
    var t = teleports[i];
    if (!t) continue;

    if (player.overlap(t)) {
       textFont("Tahoma");
      fill("white");
      textSize(27); textAlign(CENTER, CENTER);
      text(t.text + "\n[Space]",t.x, t.y - 36);

      if (keyWentDown("space")) {

        if (t.targetZone && zoneData[t.targetZone]) {
          loadZone(t.targetZone);

          player.x = t.spawnX;
          player.y = t.spawnY;
          playSound(t.sound, false);
        }
      }
    }
  }
}

function getHeldItem() {
  return inventory[selectedSlot].name;
  
}

var food = [
  "Doritos"
];
var attackCooldown = 0;
var attackTimer = 0;
var isAttacking = false;
var swingAngle = 0;

var axeCooldown = 0;
var axeTimer = 0;
var isAxe = false;
var axeAngle = 0;

var isDrinking = false;
var drinkTimer = 0;

var isEating = false;
var eatTimer = 0;

function useHeldItem() {
  var held = getHeldItem();

  // cooldown tick down
  if (attackCooldown > 0) {
    attackCooldown -= userData.attackDelay;
  }
  
  if (axeCooldown > 0) {
    axeCooldown -= userData.attackDelay;
  }

  if (dialogueOpen || (talkingTo && talkingTo.isTrader)) return;

  // =========================
  // 🗡️ SWORD USE
  // =========================
  if (held && held.indexOf("Sword") !== -1) {

    if (keyWentDown("space") && attackCooldown === 0) {
      isAttacking = true;
      attackTimer = 10;
      attackCooldown = 20;

      swingAngle = -60;
      damageEnemies(held);
    }
  }
  // =========================
  // ️ AXE USE
  // =========================
  if (held && held.indexOf("Axe") !== -1) {

    if (keyWentDown("space") && axeCooldown === 0) {
      isAxe = true;
      axeTimer = 10;
      axeCooldown = 20;

      axeAngle = -60;
        handleTrees();
    }
  }

  // =========================
  // 🧪 POTION USE
  // =========================
  if ((held && held.indexOf("Potion") !== -1) || held == "Coconut") {
    if (keyDown("space")) {
if (!isDrinking) {
  playSound("assets/minecraft-drinking-sound-effect.mp3", false);
}
      isDrinking = true;
      drinkTimer++;
      if (drinkTimer >= 60 && isDrinking) {
        handleChargableItem(held);
        removeItemByName(held, 1);
        drinkTimer = 0;
        isDrinking = false;
      }
    } else {
      isDrinking = false;
      drinkTimer = 0;
      stopSound("assets/minecraft-drinking-sound-effect.mp3");
    }
  }
  // =========================
  // 🍔 FOOD USE
  // =========================
  if (food.indexOf(held) !== -1) {
    if (keyDown("space")) {
if (!isEating) {
  playSound("assets/minecraft_eating_sound.mp3", false);
}
      isEating = true;
      eatTimer++;
      if (eatTimer >= 60 && isEating) {
        handleChargableItem(held);
        removeItemByName(held, 1);
        eatTimer = 0;
        isEating = false;
      }
    } else {
      isEating = false;
      eatTimer = 0;
      stopSound("assets/minecraft_eating_sound.mp3");
    }
  }

  // =========================
  // 🗡️ ATTACK TIMER
  // =========================
  if (attackTimer > 0) {
    attackTimer -= 1;
    swingAngle += 12;
  } else {
    isAttacking = false;
    swingAngle = 0;
  }
  if (axeTimer > 0) {
    axeTimer--;
    axeAngle += 12;
  } else {
    isAxe = false;
    axeAngle = 0;
  }
}

var swordDamage = {
  "Bronze Sword": 9,
  "Iron Sword": 17,
  "Stone Sword": 12.5,
  "Gold Sword": 22,
  "Diamond Sword": 27,
};

function damageEnemies(item) {
  for (var i = 0; i < enemies.length; i++) {
    var e = enemies[i];

var dx = e.x - player.x;
var dy = abs(e.y - player.y);

// only hit in front of player
if (
  dy < 40 &&
  ((player.mirrorX() === 1 && dx > 0) ||
   (player.mirrorX() === -1 && dx < 0)) &&
  abs(dx) < 80
) {
      e.health -= swordDamage[item];
     

    
      e.x += player.mirrorX() * 15;

      if (e.health <= 0) {
        e.remove();
      }
    }
  }
}

function clearGroup(group) {
  if (!group) return;

  for (var i = group.length - 1; i >= 0; i--) {
    group[i].remove();
  }
}

function giveItem(itemName, amount) {
  if (!itemName || amount <= 0) return false;

  var isUnstackable =
    itemName.indexOf("Sword") !== -1 ||
    itemName.indexOf("Axe") !== -1 ||
    itemName.indexOf("Bow") !== -1 ||
    itemName.indexOf("Potion") !== -1;

  // =============================
  // 🗡️ UNSTACKABLE ITEMS
  // =============================
  if (isUnstackable) {

    for (var a = 0; a < amount; a++) {

      var placed = false;

      for (var p = 0; p < inventoryPages.length; p++) {
        var page = inventoryPages[p];

        for (var i = 0; i < page.length; i++) {

          if (page[i].name === "" || page[i].amount === 0) {
            page[i].name = itemName;
            page[i].amount = 1;
            placed = true;
            break;
          }

        }

        if (placed) break;
      }

      if (!placed) return false;
    }

    return true;
  }

  // =============================
  // 📦 STACKABLE ITEMS
  // =============================

  // 1️⃣ Try to stack first
  for (var p = 0; p < inventoryPages.length; p++) {
    var page = inventoryPages[p];

    for (var i = 0; i < page.length; i++) {
      if (page[i].name === itemName) {
        page[i].amount += amount;
        return true;
      }
    }
  }

  // 2️⃣ Otherwise find empty slot
  for (var p = 0; p < inventoryPages.length; p++) {
    var page = inventoryPages[p];

    for (var i = 0; i < page.length; i++) {
      if (page[i].name === "" || page[i].amount === 0) {
        page[i].name = itemName;
        page[i].amount = amount;
        return true;
      }
    }
  }

  return false;
}

function isInventoryFull() {
  for (var i = 0; i < inventory.length; i++) {
    if (inventory[i].name === "" || inventory[i].amount === 0) {
      return false;
    }
  }
  return true;
}


function tradeNPC(npc, itemNeeded, amountNeeded, rewardName, rewardAmount) {
  
  // --- 1️⃣ Check if player has enough of the required item ---
  var hasEnough = false;

  if (itemNeeded === "Popcorn") {
    if (userData.popcorn >= amountNeeded) {
      hasEnough = true;
    }
  } else {
    // stackable/unstackable items in inventory
    var total = 0;
    for (var i = 0; i < inventory.length; i++) {
      if (inventory[i].name === itemNeeded) total += inventory[i].amount;
    }
    if (total >= amountNeeded) hasEnough = true;
  }

  if (!hasEnough) {
    dialogueText = "You don't have enough " + itemNeeded + "!";
    dialogueOpen = true;
    return false;
  }

  // --- 2️⃣ Check if reward can be given ---
  var canReceive = true;

  if (rewardName !== "Popcorn") {
    canReceive = giveItem(rewardName, rewardAmount); // uses your giveItem() function
    if (!canReceive) {
      dialogueText = "Inventory full! Cannot receive " + rewardName + ".";
      dialogueOpen = true;
      return false;
    }
  } else {
    // reward is Popcorn, just increment internal counter
    userData.popcorn += rewardAmount;
  }

  // --- 3️⃣ Subtract required item ---
  if (itemNeeded === "Popcorn") {
    userData.popcorn -= amountNeeded;
  } else {
    var remaining = amountNeeded;
    removeItemByName(itemNeeded, remaining);
  }

  // --- 4️⃣ Success message ---
  dialogueText = "Trade successful!";
  dialogueOpen = true;
  return true;
}

// --- Health Bar Settings ---
var barX = 130;
var barY = 58;
var barW = 120;
var barH = 16;

function drawHealthBar() {
// clamp health between 0–100
var hp = Math.max(0, Math.min(userData.health, 100));

// background (border)
stroke("black");
strokeWeight(2);
fill(60);
rect(barX, barY, barW, barH, 4);

// health fill
noStroke();
fill("red");
rect(barX, barY, (hp / 100) * barW, barH, 4);

// optional text (looks nice)
fill("white");
textSize(10);
textAlign(CENTER, CENTER);
text(Math.floor(hp) + "%", barX + barW / 2, barY + barH / 2);
}

function removeItemByName(itemName, amount) {
  var remaining = amount;

  // count total first (safety check like Bloxd)
  var total = 0;
  for (var i = 0; i < inventory.length; i++) {
    if (inventory[i].name === itemName) {
      total += inventory[i].amount;
    }
  }

  // not enough → fail
  if(itemName == "") {
    return false;
  }
  
  if (total < amount) {
    return false;
  }

  // remove items across slots
  for (var i = 0; i < inventory.length; i++) {
    if (inventory[i].name === itemName) {

      if (inventory[i].amount > remaining) {
        inventory[i].amount -= remaining;
        return true;
      } else {
        remaining -= inventory[i].amount;
        inventory[i].amount = 0;
        inventory[i].name = "";

        if (remaining <= 0) {
          return true;
        }
      }

    }
  }

  return true;
}

var hasSpeed = false;
var speedFrame = 0;

var hasAttackSpeed = false;
var attackSpeedFrame = 0;
function handleChargableItem(type) {
  if (type == "Health Potion") {
    userData.health = Math.min(100, userData.health + 40);
  }
  if (type == "Speed Potion" || type == "Coconut") {
    hasSpeed = true;
    addEffect("Speed", 150, "sticker_49_1"); // 150 frames = 2.5s at 60fps
  }
  if (type == "Doritos") {
   hasAttackSpeed = true;
   addEffect("Sword Speed", 1050, "sword2_1");
  }
}

function handleEffect() {
  if (hasSpeed) {
    speedFrame++;
    if (speedFrame >= 150) {
      hasSpeed = false;
    } 
  } else {
    speedFrame = 0;
    hasSpeed = false;
  }
  if (hasAttackSpeed) {
    attackSpeedFrame++;
    if (attackSpeedFrame >= 1050) {
      hasAttackSpeed = false;
    } 
  } else {
    attackSpeedFrame = 0;
    hasAttackSpeed = false;
  }
}

function dropItem(x, y, itemName, amount) {
  // 1️⃣ Remove the item from inventory
  var removed = removeItemByName(itemName, amount);
  if (!removed) {
    console.log("Cannot drop item: not enough in inventory");
    return false; 
  }

  // 2️⃣ Update selectedSlot if the slot is empty
  if (inventory[selectedSlot].name === "") {
    var found = false;
    for (var i = 0; i < inventory.length; i++) {
      if (inventory[i].name !== "") {
        selectedSlot = i;
        found = true;
        break;
      }
    }
    if (!found) selectedSlot = 0;
  }

  // 3️⃣ Store the dropped item in the current zone
  zoneData[currentArea].droppedItems = zoneData[currentArea].droppedItems || [];
  zoneData[currentArea].droppedItems.push({
    x: x,
    y: y,
    itemName: itemName,
    amount: amount
  });

  // 4️⃣ Create a sprite immediately in the world
  var drop = createSprite(x, y);
  drop.setAnimation(itemIcons[itemName] || "icon_placeholder");
  drop.scale = 0.3;
  drop.itemName = itemName;
  drop.amount = amount;
  droppedItems.add(drop);

  return true;
}

function pickUpItem() {
  if (!droppedItems || droppedItems.length === 0) return;

  for (var i = droppedItems.length - 1; i >= 0; i--) {
    var itemSprite = droppedItems[i];

    if (player.overlap(itemSprite)) {

      // Find the corresponding item in the current zone
      var zoneItems = zoneData[currentArea].droppedItems || [];
      var index = -1;
      for (var j = 0; j < zoneItems.length; j++) {
        var d = zoneItems[j];
        if (
          d.x === itemSprite.x &&
          d.y === itemSprite.y &&
          d.itemName === itemSprite.itemName &&
          d.amount === itemSprite.amount
        ) {
          index = j;
          break;
        }
      }

      // Try to give item to inventory
      var success = giveItem(itemSprite.itemName, itemSprite.amount);

      if (success) {
        // Remove the sprite
        itemSprite.remove();

        // Remove from zoneData
        if (index !== -1) {
          zoneItems.splice(index, 1);
        }

      } else {
        // Inventory full
        dialogueText = "Inventory full! Cannot pick up " + itemSprite.itemName;
        dialogueOpen = true;
      }
    }
  }
}


var isChargingBow = false;
var bowCharge = 0;
var maxBowCharge = 40;
var arrows = createGroup();

function handleBow() {

var heldItemName = inventory[selectedSlot].name;

// START charging
if (heldItemName === "Bow" && keyDown("space") && !dialogueOpen) {
  if (!isChargingBow) {
    playSound(soundNames[4], false);
  }
  isChargingBow = true;
  bowCharge++;

  // cap the charge
  if (bowCharge > maxBowCharge) {
    bowCharge = maxBowCharge;
  }
}

// RELEASE to shoot
if (
  isChargingBow &&
  keyWentUp("space")
) {
  shootArrow();
  isChargingBow = false;
  bowCharge = 0;
  playSound(soundNames[5], false);
}
}


    
function shootArrow() {
  // 🔴 Check for arrows in inventory
  var removed = removeItemByName("Arrow", 1);

  if (!removed) {
    dialogueText = "Out of arrows!";
    dialogueOpen = true;
    return;
  }

  var arrow = createSprite(player.x, player.y);
  arrow.setAnimation("icon_arrow_1");
  arrow.scale = 0.3;

  // 👉 Direction based on player facing
  var speed = 12;

  if (player.mirrorX() === -1) {
    arrow.setSpeedAndDirection(-speed, 0);
    
  } else {
    arrow.setSpeedAndDirection(speed, 0);
  }

  // optional: remove after time
  arrow.life = 120;

  // add to group
  arrows.add(arrow);
}

function handleTrees() {
  for (var i = 0; i < trees.length; i++) {
    var tree = trees[i];

    // Check if player is hitting the tree with an axe
    if (player.overlap(tree) && isAxe) {
      // Reduce tree health
      tree.health -= 1;
      playSound(soundNames[6], false);

      // Shake effect: random offset
      var shakeAmount = 3; // how much it jiggles
      tree.position.x += randomNumber(-shakeAmount, shakeAmount);
      tree.position.y += randomNumber(-shakeAmount, shakeAmount);
    }

    // Reset position slightly after hit (optional)
    if (!isAxe) {
      if (tree.originalX !== undefined) tree.position.x = tree.originalX;
      if (tree.originalY !== undefined) tree.position.y = tree.originalY;
    } else {
      // store original position if not already stored
      if (tree.originalX === undefined) tree.originalX = tree.x;
      if (tree.originalY === undefined) tree.originalY = tree.y;
    }

    // Destroy tree if health reaches 0
    if (tree.health <= 0) {
      tree.remove();
      trees.remove(tree);
      dropEntityItems(tree.x, tree.y, tree.type);
    }
  }
}

function dropEntityItems(x, y, type) {
  if (type == "oak") {
    createItemDrop(x, y, "Sap", randomNumber(2, 5));
    createItemDrop(x, y, "Wood", randomNumber(3, 6));
  }
  
}

function createItemDrop(x, y, itemName, amount) {

  zoneData[currentArea].droppedItems = zoneData[currentArea].droppedItems || [];
  zoneData[currentArea].droppedItems.push({
    x: x,
    y: y,
    itemName: itemName,
    amount: amount
  });

  var drop = createSprite(x, y);
  drop.setAnimation(itemIcons[itemName] || "icon_placeholder");
  drop.scale = 0.3;
  drop.itemName = itemName;
  drop.amount = amount;
  droppedItems.add(drop);
  
}

function handleArrows() {
  for (var i = arrows.length - 1; i >= 0; i--) {
    var arrow = arrows[i];

    for (var j = enemies.length - 1; j >= 0; j--) {
      var enemy = enemies[j];

      if (arrow.overlap(enemy)) {
        arrow.destroy();
        arrows.remove(arrow);

        enemy.health -= 10

if (enemy.health <= 0) {
  enemy.remove();
  enemies.remove(enemy);
}

      }
    }
  }
}
var enemyDamage = {
  "red slime": 12,
  "blue slime": 0.8,
  "goblin": 1.5
};

function handleEnemies() {
 for (var i = 0; i < enemies.length; i++) {
  var e = enemies[i];

  if (e.health > 0) {
    var dx = player.x - e.x;
    var dy = player.y - e.y;

    // face player
    if (dx > 0) {
      e.mirrorX(1); // facing right
    } else if (dx < 0) {
      e.mirrorX(-1); // facing left
    }

    // move toward player
    var dist = Math.sqrt(dx*dx + dy*dy);
    if (dist > 0) {
      var speed = 1; // adjust per enemy
      e.x += (dx / dist) * speed;
      e.y += (dy / dist) * speed;
    }

    // damage player if overlapping
    if (player.overlap(e)) {
      takeDamage(enemyDamage[e.type] || 0.5);
    }
  }
}
}


function handleNeeds() {
  
 if (isAttacking || isAxe) {
    push(); // save style state
    stroke("white");
    strokeWeight(4);
    noFill();
    arc(
      player.x + player.mirrorX() * 40,
      player.y,
      40,
      40,
      40,
      40
    );
    pop(); // restore style state so it doesn't affect UI
  }
handleEffect();
if (keyWentDown("q")) {
  dropItem(player.x + (player.mirrorX() * 70), player.y, getHeldItem(), 1);
}
if (tutorialOpen) {
  fill(0,0,0,180);
  stroke("white");
  rect(30, 112, 340, 145, 15);

  fill("white");
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(14);

  text(wrapText(tutorialText, 50), 200, 179);

  textSize(10);
  text("Press X or Tap to Close", 100, 245);
}
if (tutorialOpen && (keyWentDown("x") || mouseWentDown("leftButton"))) {
  tutorialOpen = false;
}
if (keyWentDown("b")) {
  currentPage++;

  if (currentPage >= inventoryPages.length) {
    currentPage = 0;
  }

  inventory = inventoryPages[currentPage];
}
if (invincibleTimer > 0) {
  invincibleTimer--;
}
 fill("black");
textSize(10);
textAlign(CENTER);
text("Bag "  + (currentPage + 1), 304, 60);

fill("#ead264");
stroke("black");
rect(313, 350, 64, 30);

fill("#ead264");
stroke("black");
rect(313, 310, 64, 30);

fill("black");
textSize(18);
noStroke();
textAlign(CENTER);
textFont("Verdana");
text("Save", 345, 365);

fill("black");
textSize(18);
noStroke();
textAlign(CENTER);
textFont("Verdana");
text("Load", 345, 325);

}

var invincibleTimer = 0; // prevents instant damage spam


function takeDamage(amount) {
  if (invincibleTimer > 0) return; // temporary invincible
  userData.health -= amount;
  invincibleTimer = 60; // 1 second at 60 FPS
  playSound("hurt_sound.mp3", false); // optional hurt sound
}

// ===== EFFECT SYSTEM WITH NAMES AND RIGHT-BAR =====
var activeEffects = []; // array of all current effects

function addEffect(name, duration, anim) {
  // Check if effect already exists
  for (var i = 0; i < activeEffects.length; i++) {
    if (activeEffects[i].name === name) {
      // refresh duration if already active
      activeEffects[i].duration = duration;
      return;
    }
  }

  // Create sprite for the icon
  var icon = createSprite(10, 370); // bottom-left start
  icon.setAnimation(anim);
  icon.scale = 0.5;
  icon.depth = 10;

  activeEffects.push({
    name: name,
    duration: duration,      // current remaining frames
    maxDuration: duration,   // store for progress calculation
    icon: icon
  });

  updateEffectPositions();
}

// Update vertical stack positions
function updateEffectPositions() {
  for (var i = 0; i < activeEffects.length; i++) {
    activeEffects[i].icon.x = 20;
    activeEffects[i].icon.y = 370 - i * 50; // 50px spacing
  }
}

// Call in draw() every frame
function handleEffectsDisplay() {
  for (var i = activeEffects.length - 1; i >= 0; i--) {
    var effect = activeEffects[i];

    // Decrease duration
    effect.duration--;

    var iconX = effect.icon.x;
    var iconY = effect.icon.y;

    // Draw effect name
    textAlign(LEFT, CENTER);
    textSize(12);
    fill(textColor);
    text(effect.name, iconX + 30, iconY - 8); // right of icon

    // Draw horizontal bar under name
    var barWidth = 80;
    var barHeight = 6;
    var progress = (effect.duration / effect.maxDuration) * barWidth;

    fill("black");
    rect(iconX + 30, iconY + 8, barWidth, barHeight, 2);
    fill("yellow");
    rect(iconX + 30, iconY + 8, progress, barHeight, 2);

    // Remove effect if duration ends
    if (effect.duration <= 0) {
      effect.icon.remove();
      activeEffects.splice(i, 1);
      updateEffectPositions();
    }
  }
}

function spawnChest(x, y, itemsInside) {
  var chest = createSprite(x, y, 40, 40);

  chest.setAnimation("chest");
  chest.items = itemsInside;
  chest.opened = false;

  chests.add(chest);
}

function handleChests() {
  for (var i = 0; i < chests.length; i++) {
    var chest = chests[i];

    if (player.overlap(chest) && !chest.opened) {
      textAlign(LEFT, CENTER);
      textSize(12);
      fill("black");
      text("Press SPACE to open chest", chest.x - 70, chest.y - 70);

var wrappedText = wrapText(getChestContentsText(chest), 31); // returns string with \n

textAlign(CENTER, TOP); // align top so each line flows downward
textSize(12);
fill("black");



text(wrappedText, chest.x, chest.y - 61);

      // open chest
      if (keyWentDown("space") && !chest.opened) {
        for (var j = 0; j < chest.items.length; j++) {
          giveItem(chest.items[j].name, chest.items[j].amount);
        }
        chest.opened = true;
        chest.setAnimation("chest_open");
      }
    }
  }
}

function getChestContentsText(chest) {
  if (!chest.items || chest.items.length === 0) return "Empty";
  
  var itemsText = chest.items.map(function(item) {
    return item.name + " x" + item.amount;
  }).join(", ");
  
  return itemsText;
}

function handlePoll() {
  if (mouseWentDown("leftButton") && mouseIsOver(PC)) {
    control = "PC";
    gameState = "saveTutorial";
    PC.destroy();
    MOBILE.destroy();
  
  }
  if (mouseWentDown("leftButton") && mouseIsOver(MOBILE)) {
    control = "MOBILE";
   PC.destroy();
    MOBILE.destroy();
    gameState = "saveTutorial";
  }
}


// Map item names to numeric IDs
var itemIDs = {};
var idItems = [];
var idCounter = 0;
for (var p = 0; p < inventoryPages.length; p++) {
  var page = inventoryPages[p];
  for (var i = 0; i < page.length; i++) {
    var itemName = page[i].name;
    if (itemName && !(itemName in itemIDs)) {
      itemIDs[itemName] = idCounter;
      idItems[idCounter] = itemName;
      idCounter++;
    }
  }
}

// Convert number to base string
function toBase(num, length) {
  if (num === undefined || num === null || isNaN(num)) num = 0;
  var str = "";
  do {
    str = baseChars[num % baseChars.length] + str;
    num = Math.floor(num / baseChars.length);
  } while (num > 0);
  while (str.length < length) str = baseChars[0] + str;
  return str;
}

// Convert base string back to number
function fromBase(str) {
  var num = 0;
  for (var i = 0; i < str.length; i++) {
    num = num * baseChars.length + baseChars.indexOf(str[i]);
  }
  return num;
}

// Generate save code
function generateSaveCode() {
  var code = "";

  // --- Save player & stats ---
  code += toBase(currentArea, 1);
  code += toBase(Math.floor(player.x), 2);
  code += toBase(Math.floor(player.y), 2);
  code += toBase(Math.floor(userData.speed * 10), 1);
  code += toBase(userData.health, 2);
  code += toBase(userData.popcorn, 2);
  code += toBase(userData.attackDelay, 1);

  // --- Save inventory pages ---
  var itemNames = Object.keys(itemIcons); // Array of all item names
  code += toBase(inventoryPages.length, 1); // number of pages

  for (var p = 0; p < inventoryPages.length; p++) {
    var slots = [];
    for (var i = 0; i < inventoryPages[p].length; i++) {
      var item = inventoryPages[p][i];
      if (item.name && item.name !== "" && item.amount > 0) {
        var id = itemNames.indexOf(item.name);
        if (id !== -1) {
          slots.push({ id: id, amount: item.amount });
        }
      }
    }

    code += toBase(slots.length, 1); // number of non-empty slots in this page
    for (var i = 0; i < slots.length; i++) {
      code += toBase(slots[i].id, 2);
      code += toBase(slots[i].amount, 2);
    }
  }

  currentSaveCode = code;
  saveMenuOpen = true;
}

// Load save code
function loadSaveCode(code) {
  var pos = 0;

  currentArea = fromBase(code[pos]);
  pos++;

  player.x = fromBase(code.substring(pos, pos + 2));
  pos += 2;

  player.y = fromBase(code.substring(pos, pos + 2));
  pos += 2;

  userData.speed = fromBase(code[pos]) / 10;
  pos++;

  userData.health = fromBase(code.substring(pos, pos + 2));
  pos += 2;

  userData.popcorn = fromBase(code.substring(pos, pos + 2));
  pos += 2;

  userData.attackDelay = fromBase(code[pos]);
  pos++;

  loadZone(currentArea);

  // --- Load inventory pages ---
  var itemNames = Object.keys(itemIcons);
  var pageCount = fromBase(code[pos]);
  pos++;

  inventoryPages = [];
  for (var p = 0; p < pageCount; p++) {
    var slotCount = fromBase(code[pos]);
    pos++;
    inventoryPages[p] = [];
    for (var i = 0; i < slotCount; i++) {
      var id = fromBase(code.substring(pos, pos + 2));
      pos += 2;
      var amount = fromBase(code.substring(pos, pos + 2));
      pos += 2;

      var name = itemNames[id];
      if (name) {
        giveItem(name, amount, p); // Use your giveItem function to add it to page p
      }
    }
  }
}
// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
