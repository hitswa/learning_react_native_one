import { useEffect, useState } from 'react';
import { Animated, Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTab, setSelectedTab] = useState<string | null>('Breakfast');
  const [arrFood, setArrFood] = useState<Array<{ icon: string; title: string; subtitle: string; color: string; stats: { protein: number; carbs: number; fats: number; }; }>>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFoodItem, setSelectedFoodItem] = useState<{ icon: string; title: string; subtitle: string; color: string; stats: { protein: number; carbs: number; fats: number; }; } | null>(null);
  const [slideAnim] = useState(new Animated.Value(Dimensions.get('window').height));

  const foodItems = {
    breakfast: [
      {
        icon: '🍳',
        title: 'Salad with Egg',
        subtitle: '🔥200 kcal - 100g',
        stats: { protein: 12, carbs: 20, fats: 8 },
        color: '#e6daae',
      },
      {
        icon: '🥞',
        title: 'Pancakes',
        subtitle: '🔥350 kcal - 150g',
        stats: { protein: 8, carbs: 45, fats: 12 },
        color: '#f5e1a4',
      },
      {
        icon: '🍓',
        title: 'Strawberry Smoothie',
        subtitle: '🔥150 kcal - 200g',
        stats: { protein: 5, carbs: 30, fats: 2 },
        color: '#f9c5d1',
      },
      {
        icon: '🥗',
        title: 'Caesar Salad',
        subtitle: '🔥250 kcal - 150g',
        stats: { protein: 10, carbs: 15, fats: 18 },
        color: '#e6daae',
      },
      {
        icon: '🍝',
        title: 'Spaghetti Bolognese',
        subtitle: '🔥600 kcal - 300g',
        stats: { protein: 25, carbs: 80, fats: 20 },
        color: '#d4a373',
      },
      {
        icon: '🍣',
        title: 'Sushi Platter',
        subtitle: '🔥350 kcal - 200g',
        stats: { protein: 15, carbs: 50, fats: 10 },
        color: '#a3d2ca',
      }
    ],
    lunch: [
      {
        icon: '🥗',
        title: 'Caesar Salad',
        subtitle: '🔥250 kcal - 150g',
        stats: { protein: 10, carbs: 15, fats: 18 },
        color: '#e6daae',
      },
      {
        icon: '🍝',
        title: 'Spaghetti Bolognese',
        subtitle: '🔥600 kcal - 300g',
        stats: { protein: 25, carbs: 80, fats: 20 },
        color: '#d4a373',
      },
      {
        icon: '🍣',
        title: 'Sushi Platter',
        subtitle: '🔥350 kcal - 200g',
        stats: { protein: 15, carbs: 50, fats: 10 },
        color: '#a3d2ca',
      }
    ],
    dinner: [
      {
        icon: '🍗',
        title: 'Grilled Chicken',
        subtitle: '🔥400 kcal - 200g',
        stats: { protein: 30, carbs: 0, fats: 20 },
        color: '#e6daae',
      },
      {
        icon: '🥦',
        title: 'Steamed Broccoli',
        subtitle: '🔥55 kcal - 100g',
        stats: { protein: 4, carbs: 11, fats: 0 },
        color: '#b5e48c',
      },
      {
        icon: '🍚',
        title: 'Fried Rice',
        subtitle: '🔥300 kcal - 200g',
        stats: { protein: 6, carbs: 60, fats: 8 },
        color: '#f0a500',
      }
    ],
  };

  useEffect(() => {
    setArrFood(foodItems[selectedTab?.toLowerCase() as keyof typeof foodItems]);
  }, [selectedTab]);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const openModal = (item: typeof selectedFoodItem) => {
    setSelectedFoodItem(item);
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: Dimensions.get('window').height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      setSelectedFoodItem(null);
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.roundCircle}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20" height="20" fill="gray">
            <path d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"/>
          </svg>
        </View>
        <View style={styles.screenTitleText}>Daily Nutrition</View>
        <View>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="30" height="30" fill="#888">
            <path d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM296 408L296 344L232 344C218.7 344 208 333.3 208 320C208 306.7 218.7 296 232 296L296 296L296 232C296 218.7 306.7 208 320 208C333.3 208 344 218.7 344 232L344 296L408 296C421.3 296 432 306.7 432 320C432 333.3 421.3 344 408 344L344 344L344 408C344 421.3 333.3 432 320 432C306.7 432 296 421.3 296 408z"/>
          </svg>
        </View>
        <View>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="30" height="30" fill="#888">
            <path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/>
          </svg>
        </View>
      </View>
      <View style={styles.horizontalCalendarScroll}>
        {[0,1,2,3,4,5,6,7,8,9,10, 11, 12, 13, 14, 15, 16, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map((_, index) => (
          <View 
            key={index} 
            style={index === selectedDate ? styles.horizontalCalendarDateActive : styles.horizontalCalendarDate}
            onTouchStart={() => setSelectedDate(index)}
          >
            <Text style={index === selectedDate ? styles.calanderDateTextActive : styles.calanderDateText}>Aug</Text>
            <Text style={index === selectedDate ? styles.calanderDateTextActive : {...styles.calanderDateText, color: '#888'}}>{(index + 1).toString().padStart(2, '0')}</Text>
          </View>
        ))}
      </View>
      <View style={styles.horizontalSlideNav}>
        <View style={styles.navCapsule}>
          <View style={selectedTab === 'Breakfast' ? styles.navCapsuleItemActive : styles.navCapsuleItem} onTouchStart={() => {
            setSelectedTab('Breakfast');
            setArrFood(foodItems.breakfast);
            // scroll to top
            scrollToTop();
          }}>Breakfast</View>
          <View style={selectedTab === 'Lunch' ? styles.navCapsuleItemActive : styles.navCapsuleItem} onTouchStart={() => {
            setSelectedTab('Lunch');
            setArrFood(foodItems.lunch);
            // scroll to top
            scrollToTop();
          }}>Lunch</View>
          <View style={selectedTab === 'Dinner' ? styles.navCapsuleItemActive : styles.navCapsuleItem} onTouchStart={() => {
            setSelectedTab('Dinner');
            setArrFood(foodItems.dinner);
            // scroll to top
            scrollToTop();
          }}>Dinner</View>
        </View>
      </View>
      <View style={styles.horizontalFoodList}>
        {[...arrFood].map((item, index) => {
          return (
            <TouchableOpacity 
              style={{...styles.foodItemCard, borderColor: item.color}} 
              key={index}
              onPress={() => openModal(item)}
            >
              <View style={{backgroundColor: item.color, opacity: 0.1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 15}}></View>
              <View style={styles.foodItemTitle}>
                <View style={styles.foodItemIcon}>{item.icon}</View>
                <View style={styles.foodItemTitleTextWrapper}>
                  <Text style={styles.foodItemTitleTextMain}>{item.title}</Text>
                  <Text style={styles.foodItemTitleTextSecondary}>{item.subtitle}</Text>
                </View>
                <View>
                  <View style={{...styles.roundCircle, borderColor: item.color}}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20" height="20" fill="gray">
                      <path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/>
                    </svg>
                  </View>
                </View>
              </View>
              <View style={styles.cardStats}>
                <View style={styles.graphItemWrapper}>
                  <View style={styles.verticleBarWrapper}>
                    <View style={styles.verticleBar}></View>
                    <View style={{
                      ...styles.verticleBarRed,
                      height: Math.max(5, (item.stats.protein / 50) * 40)
                    }}></View>
                  </View>
                  <View style={styles.graphStatsWrapper}>
                    <Text style={{ fontWeight: 'bold' }}>{item.stats.protein}g</Text>
                    <Text>Protein</Text>
                  </View>
                </View>
                <View style={styles.graphItemWrapper}>
                  <View style={styles.verticleBarWrapper}>
                    <View style={styles.verticleBar}></View>
                    <View style={{
                      ...styles.verticleBarGreen,
                      height: Math.max(5, (item.stats.carbs / 100) * 40)
                    }}></View>
                  </View>
                  <View style={styles.graphStatsWrapper}>
                    <Text style={{ fontWeight: 'bold' }}>{item.stats.carbs}g</Text>
                    <Text>Carbs</Text>
                  </View>
                </View>
                <View style={styles.graphItemWrapper}>
                  <View style={styles.verticleBarWrapper}>
                    <View style={styles.verticleBar}></View>
                    <View style={{
                      ...styles.verticleBarYellow,
                      height: Math.max(5, (item.stats.fats / 30) * 40)
                    }}></View>
                  </View>
                  <View style={styles.graphStatsWrapper}>
                    <Text style={{ fontWeight: 'bold' }}>{item.stats.fats}g</Text>
                    <Text>Fats</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )
        })}
      </View>

      {/* Modal */}
      <Modal
        animationType="none"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackground}
            activeOpacity={1}
            onPress={closeModal}
          />
          <Animated.View 
            style={[
              styles.modalContainer,
              {
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Food Details</Text>
              <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            
            {selectedFoodItem && (
              <View style={styles.modalContent}>
                <View style={styles.modalFoodHeader}>
                  <Text style={styles.modalFoodIcon}>{selectedFoodItem.icon}</Text>
                  <View style={styles.modalFoodInfo}>
                    <Text style={styles.modalFoodTitle}>{selectedFoodItem.title}</Text>
                    <Text style={styles.modalFoodSubtitle}>{selectedFoodItem.subtitle}</Text>
                  </View>
                </View>
                
                <View style={styles.modalStatsContainer}>
                  <Text style={styles.modalStatsTitle}>Nutritional Information</Text>
                  
                  <View style={styles.modalStatsGrid}>
                    <View style={styles.modalStatItem}>
                      <View style={[styles.modalStatBar, { backgroundColor: '#f47551' }]} />
                      <Text style={styles.modalStatLabel}>Protein</Text>
                      <Text style={styles.modalStatValue}>{selectedFoodItem.stats.protein}g</Text>
                    </View>
                    
                    <View style={styles.modalStatItem}>
                      <View style={[styles.modalStatBar, { backgroundColor: '#4caf50' }]} />
                      <Text style={styles.modalStatLabel}>Carbs</Text>
                      <Text style={styles.modalStatValue}>{selectedFoodItem.stats.carbs}g</Text>
                    </View>
                    
                    <View style={styles.modalStatItem}>
                      <View style={[styles.modalStatBar, { backgroundColor: '#ffeb3b' }]} />
                      <Text style={styles.modalStatLabel}>Fats</Text>
                      <Text style={styles.modalStatValue}>{selectedFoodItem.stats.fats}g</Text>
                    </View>
                  </View>
                </View>
                
                <TouchableOpacity style={[styles.addButton, { backgroundColor: selectedFoodItem.color }]}>
                  <Text style={styles.addButtonText}>Add to My Day</Text>
                </TouchableOpacity>
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  roundCircle: { width: 30, height: 30, justifyContent: 'center', alignItems: 'center', borderRadius: 15, borderWidth: 1, borderColor: '#f0f0f0' },
  cardStats: { flex: 1, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center', marginTop: 5, padding: 10 },
  graphItemWrapper: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 10 },
  verticleBarWrapper: { position: 'relative', width: 5, height: 40, justifyContent: 'flex-end', alignItems: 'center', marginRight: 10 },
  verticleBar: { position: 'absolute', bottom: 0, width: 5, height: 40, backgroundColor: '#cccccc', borderRadius: 2.5 },
  verticleBarRed: { position: 'absolute', bottom: 0, width: 5, backgroundColor: '#f47551', borderRadius: 2.5 },
  verticleBarGreen: { position: 'absolute', bottom: 0, width: 5, backgroundColor: '#4caf50', borderRadius: 2.5 },
  verticleBarYellow: { position: 'absolute', bottom: 0, width: 5, backgroundColor: '#ffeb3b', borderRadius: 2.5 },
  graphStatsWrapper: { flex: 1, flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 10, marginBottom: 10 },
  container: { flex: 1, flexDirection: 'column', justifyContent: 'flex-start', backgroundColor: 'white', padding: 20 },
  topBar: { flex: 1, flexDirection: 'row', gap: 5, maxHeight: 50, alignItems: 'center' },
  screenTitleText: { flex: 1,fontSize: 30, fontWeight: '600', marginLeft: 10, wordWrap: 'break-word' },
  horizontalCalendarScroll: { flex: 1, flexDirection: 'row', overflowX: 'scroll', maxHeight: 90, marginTop: 10 },
  horizontalCalendarDate: { flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minWidth: 72, height: 80, marginRight: 10, borderRadius: 10, backgroundColor: '#f3f3f3' },
  horizontalCalendarDateActive: { flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minWidth: 72, height: 80, marginRight: 10, borderRadius: 10, backgroundColor: '#f47551', borderWidth: 4, borderColor: '#ffb19b' },
  calanderDateText: { color: '#3c3c3c', fontSize: 20, fontWeight: '700' },
  calanderDateTextActive: { color: 'white', fontSize: 20, fontWeight: '700' },
  horizontalSlideNav: { flex: 1, flexDirection: 'row', height: 40, marginTop: 10, maxHeight: 45 },
  navCapsule: { flex: 1, flexDirection: 'row', paddingVertical: 5, borderRadius: 20, height: 34, justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f0f0f0', maxWidth: '90%', marginLeft: '5%' },
  navCapsuleItem: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 20, height: 30,},
  navCapsuleItemActive: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 20, height: 30, backgroundColor: 'white', shadowColor: 'gray', boxShadow: '0px 2px 4px rgba(0,0,0,0.1)', fontSize: 16, fontWeight: '600'  },
  horizontalFoodList: { flex: 1, gap: 20, flexDirection: 'column', overflowX: 'scroll', marginTop: 20, height: 200, overscrollBehaviorY: 'contain' },
  foodItemCard: { flex: 1, flexDirection: 'column', minWidth: 120, minHeight: 120, maxHeight: 120, marginRight: 10, borderWidth: 1, borderColor: '#e6daae', borderRadius: 15, paddingRight: 10, backgroundColor: '#fbfbfb' },
  foodItemTitle: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', fontSize: 16, fontWeight: 'bold', padding: 5, },
  foodItemIcon: { fontSize: 24, width: 40, height: 40, marginRight: 10},
  foodItemTitleTextWrapper: { flex: 1, flexDirection: 'column' },
  foodItemTitleTextMain: { fontFamily: 'System', fontSize: 14, fontWeight: '600' },
  foodItemTitleTextSecondary: { fontSize: 12, color: 'gray'},
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalBackground: {
    flex: 1,
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
    paddingBottom: 30,
    paddingHorizontal: 20,
    minHeight: '60%',
    maxHeight: '90%',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#cccccc',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
  },
  modalFoodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 15,
  },
  modalFoodIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  modalFoodInfo: {
    flex: 1,
  },
  modalFoodTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  modalFoodSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  modalStatsContainer: {
    marginBottom: 30,
  },
  modalStatsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  modalStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalStatItem: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    marginHorizontal: 5,
  },
  modalStatBar: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginBottom: 10,
  },
  modalStatLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  modalStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
